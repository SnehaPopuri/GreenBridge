import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import FarmerLayout from '../../components/farmer/FarmerLayout';
import { useAuth } from '../../contexts/AuthContext';
import { ordersAPI, productsAPI } from '../../services/api';

const CHART_DATA = [
  { name: 'Mon', value: 420 },
  { name: 'Tue', value: 380 },
  { name: 'Wed', value: 590 },
  { name: 'Thu', value: 490 },
  { name: 'Fri', value: 620 },
  { name: 'Sat', value: 720 },
  { name: 'Sun', value: 540 }
];

const FarmerOverview = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalRevenue: 0,
    activeListings: 0,
    pendingOrders: 0,
    monthRevenue: 0
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch farmer's products
      const productsResponse = await productsAPI.getAll({ farmer: user?.id });
      
      // Fetch farmer's orders
      const ordersResponse = await ordersAPI.getAll();
      
      // Calculate stats
      const activeProducts = productsResponse.data?.products?.length || 0;
      const orders = ordersResponse.data?.orders || [];
      const pendingOrdersCount = orders.filter((o: any) => o.orderStatus === 'pending').length;
      
      // Calculate revenue (mock calculation for now)
      const totalRev = orders.reduce((sum: number, order: any) => sum + (order.totalAmount || 0), 0);
      
      setStats({
        totalRevenue: totalRev,
        activeListings: activeProducts,
        pendingOrders: pendingOrdersCount,
        monthRevenue: totalRev * 0.3 // Mock calculation
      });

      setRecentOrders(orders.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400';
      case 'processing':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400';
      case 'shipped':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400';
      case 'delivered':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400';
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-400';
      default:
        return 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400';
    }
  };

  if (loading) {
    return (
      <FarmerLayout>
        <div className="flex items-center justify-center h-full">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      </FarmerLayout>
    );
  }

  return (
    <FarmerLayout>
      <div className="flex flex-col max-w-[1400px] mx-auto w-full p-6 md:p-8">
        {/* Header */}
        <header className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Welcome back, {user?.name}!</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Here's what's happening with your store today.</p>
        </header>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Revenue</p>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full font-medium">+12%</span>
            </div>
            <p className="text-3xl font-bold">${stats.totalRevenue.toFixed(2)}</p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Listings</p>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full font-medium">+2 New</span>
            </div>
            <p className="text-3xl font-bold">{stats.activeListings}</p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm ring-1 ring-primary/20">
            <div className="flex justify-between items-start mb-2">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pending Orders</p>
              <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs px-2 py-1 rounded-full font-medium">Needs Action</span>
            </div>
            <p className="text-3xl font-bold">{stats.pendingOrders}</p>
            <p className="text-sm text-primary-dark dark:text-primary mt-1 font-medium">{stats.pendingOrders} ready to ship</p>
          </div>
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Month's Revenue</p>
              <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full font-medium">+8%</span>
            </div>
            <p className="text-3xl font-bold">${stats.monthRevenue.toFixed(2)}</p>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold">Sales Performance</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Revenue trends over the last 7 days</p>
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#13ec5b" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#13ec5b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#000' }}
                />
                <Area type="monotone" dataKey="value" stroke="#13ec5b" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders Overview */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 sm:p-5 border-b border-border-light dark:border-border-dark flex justify-between items-center">
            <h3 className="text-base sm:text-lg font-bold">Recent Orders</h3>
            <Link to="/dashboard/orders" className="text-xs sm:text-sm font-medium text-primary-dark dark:text-primary hover:underline">View All</Link>
          </div>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table className="min-w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Order ID</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Customer</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Date</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Status</th>
                    <th className="px-4 sm:px-6 py-3 font-medium text-right whitespace-nowrap">Total</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 sm:px-6 py-8 text-center text-slate-500 text-xs sm:text-sm">
                      No orders yet. Start selling to see them here!
                    </td>
                  </tr>
                ) : (
                  recentOrders.map(order => (
                    <tr key={order._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 sm:px-6 py-4 font-medium whitespace-nowrap">#{order._id.slice(-6)}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                            {order.user?.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="truncate">{order.user?.name || 'Customer'}</span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-slate-500 whitespace-nowrap">{new Date(order.createdAt).toLocaleDateString()}</td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.orderStatus)}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${order.orderStatus === 'pending' ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-right font-medium whitespace-nowrap">${order.totalAmount.toFixed(2)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      </div>
    </FarmerLayout>
  );
};

export default FarmerOverview;
