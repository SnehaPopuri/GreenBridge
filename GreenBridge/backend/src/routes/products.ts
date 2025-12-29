import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import Product from '../models/Product';
import { protect, authorize, AuthRequest } from '../middleware/auth';

const router = Router();

// @route   GET /api/products
// @desc    Get all products with filters
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      category,
      minPrice,
      maxPrice,
      isOrganic,
      isLocal,
      search,
      sort,
      page = 1,
      limit = 12
    } = req.query;

    // Build query
    const query: any = { isActive: true };

    if (category) query.category = category;
    if (isOrganic === 'true') query.isOrganic = true;
    if (isLocal === 'true') query.isLocal = true;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search as string };
    }

    // Sort options
    let sortOption: any = { createdAt: -1 };
    if (sort === 'price' || sort === 'price-low') sortOption = { price: 1 };
    else if (sort === '-price' || sort === 'price-high') sortOption = { price: -1 };
    else if (sort === '-createdAt') sortOption = { createdAt: -1 };
    else if (sort === 'createdAt') sortOption = { createdAt: 1 };
    else if (sort === 'name') sortOption = { name: 1 };
    else if (sort === '-name') sortOption = { name: -1 };
    else if (sort === 'rating' || sort === '-rating') sortOption = { rating: -1 };

    // Execute query
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate('farmer', 'name farmDetails')
        .sort(sortOption)
        .skip(skip)
        .limit(limitNum),
      Product.countDocuments(query)
    ]);

    res.json({
      success: true,
      products,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/products/farmer/my-products
// @desc    Get farmer's products
// @access  Private/Farmer
router.get(
  '/farmer/my-products',
  protect,
  authorize('farmer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const products = await Product.find({ farmer: req.user?._id }).sort({ createdAt: -1 });

      res.json({
        success: true,
        products
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('farmer', 'name email farmDetails');

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.json({
      success: true,
      product
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/products
// @desc    Create a product
// @access  Private/Farmer
router.post(
  '/',
  protect,
  authorize('farmer', 'admin'),
  [
    body('name').trim().notEmpty().withMessage('Product name is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
    body('unit').isIn(['lb', 'kg', 'oz', 'ea', 'bunch', 'box', 'bag']).withMessage('Invalid unit'),
    body('category').notEmpty().withMessage('Category is required'),
    body('stock').isInt({ min: 0 }).withMessage('Stock must be a positive number')
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const productData = {
        ...req.body,
        farmer: req.user?._id,
        farmName: req.user?.farmDetails?.farmName || req.user?.name
      };

      const product = await Product.create(productData);

      res.status(201).json({
        success: true,
        product
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Private/Farmer
router.put(
  '/:id',
  protect,
  authorize('farmer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      let product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      // Check ownership
      if (product.farmer.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to update this product'
        });
      }

      product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
      });

      res.json({
        success: true,
        product
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Private/Farmer
router.delete(
  '/:id',
  protect,
  authorize('farmer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const product = await Product.findById(req.params.id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found'
        });
      }

      // Check ownership
      if (product.farmer.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to delete this product'
        });
      }

      await product.deleteOne();

      res.json({
        success: true,
        message: 'Product deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

export default router;
