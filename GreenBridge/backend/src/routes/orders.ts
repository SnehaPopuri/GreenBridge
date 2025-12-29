import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import Order from '../models/Order';
import Cart from '../models/Cart';
import Product from '../models/Product';
import { protect, authorize, AuthRequest } from '../middleware/auth';

const router = Router();

// @route   POST /api/orders
// @desc    Create a new order
// @access  Private
router.post(
  '/',
  protect,
  [
    body('items').isArray({ min: 1 }).withMessage('Items are required'),
    body('shippingAddress').notEmpty().withMessage('Shipping address is required'),
    body('paymentMethod').notEmpty().withMessage('Payment method is required')
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { items, shippingAddress, paymentMethod, notes } = req.body;

      // Validate stock and calculate total
      let totalAmount = 0;
      const orderItems = [];

      for (const item of items) {
        const product = await Product.findById(item.product);
        if (!product) {
          return res.status(404).json({
            success: false,
            message: `Product ${item.product} not found`
          });
        }

        if (product.stock < item.quantity) {
          return res.status(400).json({
            success: false,
            message: `Insufficient stock for ${product.name}`
          });
        }

        totalAmount += product.price * item.quantity;
        orderItems.push({
          product: product._id,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
          unit: product.unit,
          image: product.images[0] || ''
        });

        // Update stock
        product.stock -= item.quantity;
        await product.save();
      }

      // Create order
      const order = await Order.create({
        user: req.user?._id,
        items: orderItems,
        totalAmount,
        shippingAddress,
        paymentMethod,
        notes
      });

      // Clear cart
      await Cart.findOneAndUpdate({ user: req.user?._id }, { items: [] });

      res.status(201).json({
        success: true,
        data: order
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', protect, async (req: AuthRequest, res: Response) => {
  try {
    const orders = await Order.find({ user: req.user?._id })
      .sort({ createdAt: -1 })
      .populate('items.product');

    res.json({
      success: true,
      data: orders
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get('/:id', protect, async (req: AuthRequest, res: Response) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product user');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is a farmer who sold products
    if (
      order.user._id.toString() !== req.user?._id.toString() &&
      req.user?.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.json({
      success: true,
      data: order
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private/Admin/Farmer
router.put(
  '/:id/status',
  protect,
  authorize('farmer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { orderStatus } = req.body;

      const order = await Order.findById(req.params.id);

      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found'
        });
      }

      order.orderStatus = orderStatus;
      await order.save();

      res.json({
        success: true,
        data: order
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// @route   GET /api/orders/farmer/all
// @desc    Get all orders for farmer's products
// @access  Private/Farmer
router.get('/farmer/all', protect, authorize('farmer', 'admin'), async (req: AuthRequest, res: Response) => {
  try {
    const products = await Product.find({ farmer: req.user?._id }).select('_id');
    const productIds = products.map((p) => p._id);

    const orders = await Order.find({
      'items.product': { $in: productIds }
    })
      .sort({ createdAt: -1 })
      .populate('user', 'name email')
      .populate('items.product');

    res.json({
      success: true,
      data: orders
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
