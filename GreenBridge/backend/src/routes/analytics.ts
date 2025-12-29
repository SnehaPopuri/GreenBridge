import { Router, Response } from 'express';
import Order from '../models/Order';
import Product from '../models/Product';
import { protect, authorize, AuthRequest } from '../middleware/auth';

const router = Router();

// @route   GET /api/analytics/farmer
// @desc    Get farmer analytics data
// @access  Private/Farmer
router.get('/farmer', protect, authorize('farmer', 'admin'), async (req: AuthRequest, res: Response) => {
  try {
    // Get farmer's products
    const products = await Product.find({ farmer: req.user?._id });
    const productIds = products.map(p => p._id);

    // Get all orders containing farmer's products
    const orders = await Order.find({
      'items.product': { $in: productIds }
    }).populate('items.product');

    // Calculate revenue by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const recentOrders = orders.filter(order => 
      new Date(order.createdAt) >= sixMonthsAgo
    );

    const monthlyRevenue = new Map<string, number>();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    recentOrders.forEach(order => {
      const monthIndex = new Date(order.createdAt).getMonth();
      const monthName = months[monthIndex];
      
      // Calculate revenue only for farmer's products
      const farmerRevenue = order.items
        .filter((item: any) => productIds.some(id => id.toString() === item.product._id.toString()))
        .reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
      
      monthlyRevenue.set(monthName, (monthlyRevenue.get(monthName) || 0) + farmerRevenue);
    });

    const revenueByMonth = Array.from(monthlyRevenue.entries()).map(([month, revenue]) => ({
      month,
      revenue: Math.round(revenue)
    }));

    // Calculate sales by category
    const categoryRevenue = new Map<string, number>();
    orders.forEach(order => {
      order.items.forEach((item: any) => {
        const product = item.product;
        if (productIds.some(id => id.toString() === product._id.toString())) {
          const revenue = item.price * item.quantity;
          categoryRevenue.set(
            product.category,
            (categoryRevenue.get(product.category) || 0) + revenue
          );
        }
      });
    });

    const salesByCategory = Array.from(categoryRevenue.entries()).map(([name, value]) => ({
      name,
      value: Math.round(value)
    }));

    // Calculate top products by revenue
    const productRevenue = new Map<string, { name: string, revenue: number }>();
    orders.forEach(order => {
      order.items.forEach((item: any) => {
        const product = item.product;
        if (productIds.some(id => id.toString() === product._id.toString())) {
          const revenue = item.price * item.quantity;
          const existing = productRevenue.get(product._id.toString());
          productRevenue.set(product._id.toString(), {
            name: product.name,
            revenue: (existing?.revenue || 0) + revenue
          });
        }
      });
    });

    const topProducts = Array.from(productRevenue.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5)
      .map(p => ({
        name: p.name,
        revenue: Math.round(p.revenue)
      }));

    // Order statistics
    const orderStats = {
      total: orders.length,
      completed: orders.filter(o => o.orderStatus === 'delivered').length,
      pending: orders.filter(o => ['pending', 'processing', 'shipped'].includes(o.orderStatus)).length,
      cancelled: orders.filter(o => o.orderStatus === 'cancelled').length
    };

    // Total revenue
    const totalRevenue = orders.reduce((sum, order) => {
      const farmerRevenue = order.items
        .filter((item: any) => productIds.some(id => id.toString() === item.product._id.toString()))
        .reduce((itemSum: number, item: any) => itemSum + (item.price * item.quantity), 0);
      return sum + farmerRevenue;
    }, 0);

    res.json({
      success: true,
      data: {
        revenueByMonth,
        salesByCategory,
        topProducts,
        orderStats,
        totalRevenue: Math.round(totalRevenue),
        totalProducts: products.length
      }
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

export default router;
