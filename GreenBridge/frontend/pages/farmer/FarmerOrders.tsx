import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import FarmerLayout from '../../components/farmer/FarmerLayout';
import { ordersAPI } from '../../services/api';

const FarmerOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await ordersAPI.getFarmerOrders();
      setOrders(response.data?.data || []);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, status: string) => {
    const loadingToast = toast.loading('Updating order status...');
    try {
      await ordersAPI.updateStatus(orderId, status);
      setOrders(orders.map(o => o._id === orderId ? {...o, orderStatus: status} : o));
      if (selectedOrder?._id === orderId) {
        setSelectedOrder({...selectedOrder, orderStatus: status});
      }
      toast.success(`Order status updated to ${status}!`, { id: loadingToast });
    } catch (error) {
      console.error('Failed to update order status:', error);
      toast.error('Failed to update order status', { id: loadingToast });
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

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.orderStatus === filter);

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
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Order Management</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Track and manage customer orders.</p>
        </header>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                filter === status
                  ? 'bg-primary text-text-main'
                  : 'bg-surface-light dark:bg-surface-dark text-text-main dark:text-white border border-border-light dark:border-border-dark hover:border-primary'
              }`}
            >
              {status} {status === 'all' && `(${orders.length})`}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden">
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table className="min-w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Order ID</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Customer</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Items</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Date</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Status</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Total</th>
                    <th className="px-4 sm:px-6 py-3 font-medium text-right whitespace-nowrap">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 sm:px-6 py-12 text-center text-slate-500">
                        No {filter !== 'all' ? filter : ''} orders found.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map(order => (
                      <tr key={order._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-4 sm:px-6 py-4 font-medium whitespace-nowrap">#{order._id.slice(-6)}</td>
                        <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                              {order.user?.name?.charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate">{order.user?.name || 'Customer'}</p>
                            <p className="text-xs text-slate-500 truncate">{order.user?.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">{order.items?.length || 0} items</td>
                      <td className="px-4 sm:px-6 py-4 text-slate-500 whitespace-nowrap">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(order.orderStatus)}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${order.orderStatus === 'pending' ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                          {order.orderStatus}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 font-medium whitespace-nowrap">${order.totalAmount.toFixed(2)}</td>
                      <td className="px-4 sm:px-6 py-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="text-primary hover:underline font-medium text-sm"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl border border-border-light dark:border-border-dark flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-border-light dark:border-border-dark flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold">Order #{selectedOrder._id.slice(-6)}</h3>
                <p className="text-sm text-slate-500">{new Date(selectedOrder.createdAt).toLocaleString()}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Customer Info */}
              <div>
                <h4 className="font-bold mb-3">Customer Information</h4>
                <div className="bg-background-light dark:bg-background-dark rounded-lg p-4">
                  <p className="font-medium">{selectedOrder.user?.name}</p>
                  <p className="text-sm text-slate-500">{selectedOrder.user?.email}</p>
                  <p className="text-sm text-slate-500 mt-2">
                    {selectedOrder.shippingAddress?.street}<br />
                    {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.state} {selectedOrder.shippingAddress?.zipCode}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="font-bold mb-3">Order Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items?.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-background-light dark:bg-background-dark rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-slate-500">Quantity: {item.quantity}</p>
                      </div>
                      <p className="font-bold">${item.price.toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t border-border-light dark:border-border-dark pt-4">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total Amount</span>
                  <span className="text-primary">${selectedOrder.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {/* Status Update */}
              <div>
                <h4 className="font-bold mb-3">Update Order Status</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => (
                    <button
                      key={status}
                      onClick={() => updateOrderStatus(selectedOrder._id, status)}
                      disabled={selectedOrder.orderStatus === status}
                      className={`px-3 py-2 rounded-lg font-medium text-sm capitalize transition-colors ${
                        selectedOrder.orderStatus === status
                          ? 'bg-primary text-text-main cursor-default'
                          : 'bg-background-light dark:bg-background-dark hover:bg-primary/10 border border-border-light dark:border-border-dark'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-border-light dark:border-border-dark flex justify-end">
              <button 
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 rounded-lg bg-primary text-text-main font-bold hover:bg-primary-dark transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </FarmerLayout>
  );
};

export default FarmerOrders;
