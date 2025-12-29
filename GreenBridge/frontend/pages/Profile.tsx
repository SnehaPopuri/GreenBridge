import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Package, Clock, CheckCircle, XCircle, User, ShoppingBag, MapPin, Store, Shield, Edit, Eye, EyeOff, CreditCard, Heart, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { ordersAPI, authAPI } from '../services/api';

const Profile = () => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const { favorites, loading: favoritesLoading, toggleFavorite, refreshFavorites } = useFavorites();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'security'>(
    (searchParams.get('tab') as any) || 'profile'
  );
  const [isEditing, setIsEditing] = useState(false);
  const [orders, setOrders] = useState<any[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (activeTab === 'orders') {
      fetchOrders();
    } else if (activeTab === 'addresses') {
      refreshFavorites();
    }
  }, [activeTab]);

  const fetchOrders = async () => {
    try {
      setOrdersLoading(true);
      const response = await ordersAPI.getAll();
      setOrders(response.data?.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await authAPI.updateProfile(formData);
      setUser(response.data.user);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    
    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
      await authAPI.updateProfile({ password: passwordData.newPassword });
      toast.success('Password updated successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error('Failed to update password');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': 
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
      case 'shipped': 
      case 'in transit':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400';
      case 'processing': 
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
      default: 
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered':
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'shipped':
      case 'in transit':
        return <Package className="w-4 h-4" />;
      case 'processing':
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-primary to-green-500 text-text-main py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl font-bold">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
              <p className="text-text-main/80 flex items-center gap-2">
                <User className="w-4 h-4" />
                {user?.email}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex mb-6 text-sm font-medium text-text-muted">
          <ol className="inline-flex items-center space-x-2">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><span className="text-gray-400">/</span></li>
            <li aria-current="page" className="text-text-main dark:text-white font-semibold">My Profile</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-3">
            <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-6 sticky top-24">
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'profile'
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-text-main dark:text-white hover:bg-background-light dark:hover:bg-background-dark'
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span>Profile Information</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'orders'
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-text-main dark:text-white hover:bg-background-light dark:hover:bg-background-dark'
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>My Orders</span>
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'security'
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-text-main dark:text-white hover:bg-background-light dark:hover:bg-background-dark'
                  }`}
                >
                  <Shield className="w-5 h-5" />
                  <span>Security</span>
                </button>
                <button
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === 'addresses'
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-text-main dark:text-white hover:bg-background-light dark:hover:bg-background-dark'
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  <span>Favorites</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9">
            {/* Profile Information Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-text-main dark:text-white">Profile Information</h2>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      Edit Profile
                    </button>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-text-main dark:text-white mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-text-main dark:text-white mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        disabled
                        className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg opacity-60 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-text-main dark:text-white mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        disabled={!isEditing}
                        className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-text-main dark:text-white mb-2">
                        Account Type
                      </label>
                      <div className="px-4 py-3 bg-primary/10 border border-primary/20 rounded-lg">
                        <span className="text-primary font-semibold capitalize">{user?.role}</span>
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex gap-4 pt-4">
                      <button
                        type="submit"
                        className="px-6 py-3 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
                      >
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-text-main dark:text-white font-semibold rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </form>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-8 border-t border-border-light dark:border-border-dark">
                  <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-500 rounded-lg">
                        <ShoppingBag className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Orders</p>
                        <p className="text-2xl font-bold text-text-main dark:text-white">{orders.length}</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary rounded-lg">
                        <CreditCard className="w-6 h-6 text-text-main" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Spent</p>
                        <p className="text-2xl font-bold text-text-main dark:text-white">
                          ${orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-500 rounded-lg">
                        <Heart className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Favorites</p>
                        <p className="text-2xl font-bold text-text-main dark:text-white">0</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark overflow-hidden">
                <div className="p-6 border-b border-border-light dark:border-border-dark">
                  <h2 className="text-2xl font-bold text-text-main dark:text-white">My Orders</h2>
                  <p className="text-sm text-text-muted mt-1">View and track all your orders</p>
                </div>
                
                {ordersLoading ? (
                  <div className="p-6 space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-lg" />
                      </div>
                    ))}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="text-center py-16 px-6">
                    <Package className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                    <p className="text-text-muted mb-4">No orders yet</p>
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-background-light dark:bg-background-dark">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">
                            Order ID
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">
                            Date
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">
                            Items
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">
                            Total
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-light dark:divide-border-dark">
                        {orders.map((order) => (
                          <tr key={order._id} className="hover:bg-background-light dark:hover:bg-background-dark transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-sm font-medium text-text-main dark:text-white">
                                #{order._id.slice(-8).toUpperCase()}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-sm text-text-muted">
                                {new Date(order.createdAt).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-text-main dark:text-white">
                                {order.items?.length || 0} item{order.items?.length !== 1 ? 's' : ''}
                              </div>
                              <div className="text-xs text-text-muted mt-1">
                                {order.items?.slice(0, 2).map((item: any, idx: number) => (
                                  <div key={idx}>
                                    {item.product?.name || 'Product'} x{item.quantity}
                                  </div>
                                ))}
                                {order.items?.length > 2 && (
                                  <div className="text-xs text-text-muted">+ {order.items.length - 2} more</div>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="text-sm font-bold text-text-main dark:text-white">
                                ${order.totalAmount.toFixed(2)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.orderStatus || 'pending')}`}>
                                {getStatusIcon(order.orderStatus || 'pending')}
                                <span className="capitalize">{order.orderStatus || 'Pending'}</span>
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <button 
                                onClick={() => {
                                  setSelectedOrder(order);
                                  setShowOrderDetails(true);
                                }}
                                className="text-sm text-primary hover:text-green-500 font-medium transition-colors"
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-text-main dark:text-white">Security Settings</h2>
                  <p className="text-sm text-text-muted mt-1">Manage your password and security preferences</p>
                </div>

                <form onSubmit={handlePasswordChange} className="max-w-2xl space-y-6">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex items-start gap-3">
                    <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-900 dark:text-blue-300">Keep your account secure</p>
                      <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">
                        Use a strong password with at least 6 characters including letters and numbers
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text-main dark:text-white mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main dark:text-white"
                      placeholder="Enter current password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text-main dark:text-white mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main dark:text-white"
                      placeholder="Enter new password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-text-main dark:text-white mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="w-full px-4 py-3 bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main dark:text-white"
                      placeholder="Confirm new password"
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors flex items-center gap-2"
                    >
                      <Shield className="w-4 h-4" />
                      Update Password
                    </button>
                    <button
                      type="button"
                      onClick={() => setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })}
                      className="px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-text-main dark:text-white font-semibold rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>

                {/* Additional Security Options */}
                <div className="mt-8 pt-8 border-t border-border-light dark:border-border-dark">
                  <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">Additional Security</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-background-light dark:bg-background-dark rounded-lg">
                      <div>
                        <p className="font-medium text-text-main dark:text-white">Two-Factor Authentication</p>
                        <p className="text-sm text-text-muted">Add an extra layer of security to your account</p>
                      </div>
                      <button className="px-4 py-2 text-sm font-medium text-primary hover:text-green-500 transition-colors">
                        Enable
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-background-light dark:bg-background-dark rounded-lg">
                      <div>
                        <p className="font-medium text-text-main dark:text-white">Login Notifications</p>
                        <p className="text-sm text-text-muted">Get notified when someone logs into your account</p>
                      </div>
                      <button className="px-4 py-2 text-sm font-medium text-primary hover:text-green-500 transition-colors">
                        Enable
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Addresses Tab - Now Favorites */}
            {activeTab === 'addresses' && (
              <div className="bg-white dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark overflow-hidden">
                <div className="p-6 border-b border-border-light dark:border-border-dark">
                  <h2 className="text-2xl font-bold text-text-main dark:text-white">My Favorites</h2>
                  <p className="text-text-muted text-sm mt-1">Products you've saved for later</p>
                </div>
                
                {favoritesLoading ? (
                  <div className="p-6 space-y-4">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse flex gap-4">
                        <div className="bg-gray-200 dark:bg-gray-700 rounded-lg h-24 w-24" />
                        <div className="flex-1 space-y-2">
                          <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-3/4" />
                          <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-1/2" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : favorites.length === 0 ? (
                  <div className="text-center py-16 px-6">
                    <Heart className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                    <p className="text-lg font-medium text-text-main dark:text-white mb-2">No favorites yet</p>
                    <p className="text-text-muted mb-6">Start adding products to your favorites!</p>
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      Browse Products
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-surface-light dark:bg-background-dark">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">Product</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">Category</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">Price</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">Stock</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">Added</th>
                          <th className="px-6 py-4 text-right text-xs font-semibold text-text-main dark:text-white uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-light dark:divide-border-dark">
                        {favorites.map((favorite) => (
                          <tr key={favorite._id} className="hover:bg-surface-light dark:hover:bg-background-dark transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-4">
                                <img
                                  src={favorite.product?.images?.[0] || '/placeholder.png'}
                                  alt={favorite.product?.name}
                                  className="w-16 h-16 rounded-lg object-cover border border-border-light dark:border-border-dark"
                                />
                                <div>
                                  <Link
                                    to={`/product/${favorite.product?._id}`}
                                    className="font-semibold text-text-main dark:text-white hover:text-primary transition-colors"
                                  >
                                    {favorite.product?.name}
                                  </Link>
                                  {favorite.product?.isOrganic && (
                                    <span className="inline-block mt-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 px-2 py-0.5 rounded-full">
                                      Organic
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-text-muted">{favorite.product?.category}</span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-bold text-text-main dark:text-white">
                                ${favorite.product?.price?.toFixed(2)}
                                <span className="text-sm font-normal text-text-muted ml-1">
                                  /{favorite.product?.unit}
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              {favorite.product?.stock > 0 ? (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                                  <CheckCircle className="w-3 h-3" />
                                  In Stock ({favorite.product.stock})
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-full">
                                  <XCircle className="w-3 h-3" />
                                  Out of Stock
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <span className="text-text-muted text-sm">
                                {new Date(favorite.createdAt).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => navigate(`/product/${favorite.product?._id}`)}
                                  className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                                  title="View Product"
                                >
                                  <Eye className="w-5 h-5" />
                                </button>
                                <button
                                  onClick={() => toggleFavorite(favorite.product?._id, favorite.product?.name)}
                                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                  title="Remove from Favorites"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Order Details Modal */}
      {showOrderDetails && selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75 dark:bg-gray-900 dark:bg-opacity-80"
              onClick={() => setShowOrderDetails(false)}
            />

            {/* Modal */}
            <div className="inline-block w-full max-w-3xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-surface-dark rounded-2xl shadow-xl">
              {/* Header */}
              <div className="px-6 py-4 border-b border-border-light dark:border-border-dark bg-gradient-to-r from-primary/10 to-green-50 dark:from-primary/20 dark:to-green-900/20">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-text-main dark:text-white">Order Details</h3>
                    <p className="text-sm text-text-muted mt-1">
                      Order #{selectedOrder._id.slice(-8).toUpperCase()}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowOrderDetails(false)}
                    className="p-2 hover:bg-white/50 dark:hover:bg-black/20 rounded-lg transition-colors"
                  >
                    <XCircle className="w-6 h-6 text-text-muted" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                {/* Order Info Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-background-light dark:bg-background-dark rounded-lg">
                  <div>
                    <p className="text-sm text-text-muted mb-1">Order Date</p>
                    <p className="font-semibold text-text-main dark:text-white">
                      {new Date(selectedOrder.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Status</p>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedOrder.orderStatus || 'pending')}`}>
                      {getStatusIcon(selectedOrder.orderStatus || 'pending')}
                      <span className="capitalize">{selectedOrder.orderStatus || 'Pending'}</span>
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Payment Method</p>
                    <p className="font-semibold text-text-main dark:text-white capitalize">
                      {selectedOrder.paymentMethod?.replace('_', ' ') || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted mb-1">Total Amount</p>
                    <p className="font-bold text-xl text-primary">
                      ${selectedOrder.totalAmount.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="mb-6 p-4 bg-background-light dark:bg-background-dark rounded-lg">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-text-main dark:text-white mb-1">Delivery Address</p>
                      <p className="text-sm text-text-muted">
                        {selectedOrder.shippingAddress?.street || 'N/A'}<br />
                        {selectedOrder.shippingAddress?.city && `${selectedOrder.shippingAddress.city}, `}
                        {selectedOrder.shippingAddress?.state && `${selectedOrder.shippingAddress.state} `}
                        {selectedOrder.shippingAddress?.zipCode || ''}
                        {selectedOrder.shippingAddress?.country && <><br />{selectedOrder.shippingAddress.country}</>}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div>
                  <h4 className="font-bold text-text-main dark:text-white mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-primary" />
                    Order Items ({selectedOrder.items?.length || 0})
                  </h4>
                  <div className="space-y-3">
                    {selectedOrder.items?.map((item: any, idx: number) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-4 p-4 bg-background-light dark:bg-background-dark rounded-lg hover:shadow-sm transition-shadow"
                      >
                        <img
                          src={item.product?.images?.[0] || '/placeholder.png'}
                          alt={item.product?.name || 'Product'}
                          className="w-20 h-20 rounded-lg object-cover border border-border-light dark:border-border-dark"
                        />
                        <div className="flex-1">
                          <h5 className="font-semibold text-text-main dark:text-white mb-1">
                            {item.product?.name || 'Product'}
                          </h5>
                          <div className="flex items-center gap-4 text-sm text-text-muted">
                            <span>Quantity: {item.quantity}</span>
                            <span>Price: ${item.price?.toFixed(2)}</span>
                            {item.product?.isOrganic && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400">
                                Organic
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-text-main dark:text-white">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="mt-6 p-4 bg-gradient-to-br from-primary/5 to-green-50 dark:from-primary/10 dark:to-green-900/20 rounded-lg border border-primary/20">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Subtotal</span>
                      <span className="font-medium text-text-main dark:text-white">
                        ${selectedOrder.items?.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-text-muted">Shipping</span>
                      <span className="font-medium text-text-main dark:text-white">$0.00</span>
                    </div>
                    <div className="pt-2 border-t border-primary/20 flex justify-between">
                      <span className="font-bold text-text-main dark:text-white">Total</span>
                      <span className="font-bold text-xl text-primary">
                        ${selectedOrder.totalAmount.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark flex justify-end gap-3">
                <button
                  onClick={() => setShowOrderDetails(false)}
                  className="px-6 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-text-main dark:text-white font-medium rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
