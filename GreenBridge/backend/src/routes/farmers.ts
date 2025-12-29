import { Router, Response } from 'express';
import User from '../models/User';
import Product from '../models/Product';

const router = Router();

// @route   GET /api/farmers
// @desc    Get all farmers
// @access  Public
router.get('/', async (req, res) => {
  try {
    const farmers = await User.find({ role: 'farmer' }).select('-password');
    
    // Get product count for each farmer
    const farmersWithStats = await Promise.all(
      farmers.map(async (farmer) => {
        const products = await Product.find({ farmer: farmer._id });
        const categories = [...new Set(products.map(p => p.category))];
        
        return {
          ...farmer.toObject(),
          productCount: products.length,
          categories
        };
      })
    );

    res.json({
      success: true,
      data: { farmers: farmersWithStats }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching farmers'
    });
  }
});

// @route   GET /api/farmers/:id
// @desc    Get farmer by ID with their products
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 8 } = req.query;

    // Get farmer details
    const farmer = await User.findById(id).select('-password');
    
    if (!farmer || farmer.role !== 'farmer') {
      return res.status(404).json({
        success: false,
        message: 'Farmer not found'
      });
    }

    // Pagination
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    // Get paginated products from this farmer
    const products = await Product.find({ farmer: id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    // Get total count for pagination
    const totalProducts = await Product.countDocuments({ farmer: id });
    const totalPages = Math.ceil(totalProducts / limitNum);

    // Calculate stats
    const allProducts = await Product.find({ farmer: id });
    const categories = [...new Set(allProducts.map(p => p.category))];
    const averageRating = allProducts.length > 0 
      ? allProducts.reduce((acc, p) => acc + (p.rating || 4.8), 0) / allProducts.length 
      : 4.8;
    const organicCount = allProducts.filter(p => p.isOrganic).length;

    res.json({
      success: true,
      data: {
        farmer: {
          ...farmer.toObject(),
          stats: {
            totalProducts: allProducts.length,
            categories,
            averageRating: averageRating.toFixed(1),
            organicCount,
            organicPercentage: allProducts.length > 0 ? ((organicCount / allProducts.length) * 100).toFixed(0) : 0
          }
        },
        products,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: totalProducts,
          pages: totalPages
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching farmer details'
    });
  }
});

export default router;
