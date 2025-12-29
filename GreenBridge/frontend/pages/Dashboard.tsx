import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { DASHBOARD_ORDERS, CHART_DATA, PRODUCTS } from '../constants';
import { Product } from '../types';

type DashboardView = 'overview' | 'inventory' | 'orders' | 'analytics';

const Dashboard = () => {
  const [currentView, setCurrentView] = useState<DashboardView>('overview');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: 'Vegetables',
    price: 0,
    unit: 'lb',
    stock: '0',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBX_T5c7-xkJsqmXRl3p_dXkk4WWVTiy5AYVAlFmLfw_81qmJi_4E8ZiRhiFrIhzU-EYP2Sn8VfBaMuc6pcC2Ok7zjAa9vGvs8HCUKZGrjlS99_re8YmQKeXiNm3Ws7KMbEc-FoPDs1pNBmXK7fXvi8sriZVwZtkh2tzaRI7AcxaWBK1oVbAoqukifu9qYaKymdkZ_4h0fI_98HLkQw9TePLONcUuHvUMtZ77lHi6Kk3rgOH0RzFAsNDc-zVCagShceJ6KwNHbQFY'
  });

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
         name: '',
         category: 'Vegetables',
         price: 0,
         unit: 'lb',
         stock: '0',
         image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBX_T5c7-xkJsqmXRl3p_dXkk4WWVTiy5AYVAlFmLfw_81qmJi_4E8ZiRhiFrIhzU-EYP2Sn8VfBaMuc6pcC2Ok7zjAa9vGvs8HCUKZGrjlS99_re8YmQKeXiNm3Ws7KMbEc-FoPDs1pNBmXK7fXvi8sriZVwZtkh2tzaRI7AcxaWBK1oVbAoqukifu9qYaKymdkZ_4h0fI_98HLkQw9TePLONcUuHvUMtZ77lHi6Kk3rgOH0RzFAsNDc-zVCagShceJ6KwNHbQFY'
      });
    }
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      setProducts(products.map(p => p.id === editingProduct.id ? { ...p, ...formData } as Product : p));
    } else {
      const newProduct: Product = {
        ...formData,
        id: Math.max(...products.map(p => p.id), 0) + 1,
        farmName: 'Harvest Farms', // Default for this dashboard
        reviewsCount: 0,
        rating: 0,
      } as Product;
      setProducts([newProduct, ...products]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 h-full bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark">
        <div className="p-6">
           <Link to="/" className="flex items-center gap-3 mb-8">
             <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-text-main">
               <span className="material-symbols-outlined">eco</span>
             </div>
             <div>
               <h1 className="text-lg font-bold leading-none">GreenBridge</h1>
               <p className="text-sm text-slate-500 dark:text-slate-400">Farmer Portal</p>
             </div>
           </Link>
           <nav className="flex flex-col gap-2">
             <button 
               onClick={() => setCurrentView('overview')}
               className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors w-full text-left ${currentView === 'overview' ? 'bg-primary/10 text-primary-dark dark:text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
             >
               <span className="material-symbols-outlined">dashboard</span> Dashboard
             </button>
             <button 
               onClick={() => setCurrentView('inventory')}
               className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors w-full text-left ${currentView === 'inventory' ? 'bg-primary/10 text-primary-dark dark:text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
             >
               <span className="material-symbols-outlined">potted_plant</span> Products & Inventory
             </button>
             <button 
               onClick={() => setCurrentView('orders')}
               className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors w-full text-left ${currentView === 'orders' ? 'bg-primary/10 text-primary-dark dark:text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
             >
               <span className="material-symbols-outlined">shopping_cart</span> Orders
             </button>
             <button 
               onClick={() => setCurrentView('analytics')}
               className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors w-full text-left ${currentView === 'analytics' ? 'bg-primary/10 text-primary-dark dark:text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
             >
               <span className="material-symbols-outlined">bar_chart</span> Analytics
             </button>
           </nav>
        </div>
        <div className="mt-auto p-6 border-t border-border-light dark:border-border-dark">
          <div className="flex items-center gap-3 mb-4">
             <div className="rounded-full h-10 w-10 border-2 border-primary bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfqDfsapw84Gp3JhsDSX8yS3-g8wzTW5QhDbwk5DX9R4ROA6r5bEOGFlhwRhE0-GDK91yI88dXkMalTp0WPMf89Ngl1gVg6wT3-kxr9LWW3-5qf16oC8K7r82iFZAwDEFSHg5-pRsK6xBHw0QiUMy_YIEJq3Hk-4oXNXfL7PF5PqtNn5Lqv_G5Am0Bk5uhfz14YgKoRfydP0ADx_WT2YTONCFJUz9bqZy0GJhpHvSeSwGRbMivM5Aip7gwKgcwUlfqviFB6Z1F_zE")'}}></div>
             <div className="flex flex-col">
               <p className="text-sm font-semibold">Harvest Farms</p>
               <p className="text-xs text-slate-500">Pro Seller</p>
             </div>
          </div>
          <Link to="/" className="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold transition-colors">
            <span className="material-symbols-outlined">logout</span> Logout
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto">
        <div className="flex flex-col max-w-[1400px] mx-auto w-full p-6 md:p-8">
           
           {/* Header */}
           <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
             <div>
               <h2 className="text-3xl font-bold tracking-tight">
                 {currentView === 'overview' && "Welcome back, Harvest Farms"}
                 {currentView === 'inventory' && "Product Management"}
                 {currentView === 'orders' && "Order Management"}
                 {currentView === 'analytics' && "Performance Analytics"}
               </h2>
               <p className="text-slate-500 dark:text-slate-400">
                  {currentView === 'overview' && "Here's what's happening with your store today."}
                  {currentView === 'inventory' && "Manage your listings and stock levels."}
               </p>
             </div>
             {currentView === 'inventory' && (
               <button 
                 onClick={() => handleOpenModal()}
                 className="flex items-center gap-2 justify-center rounded-lg h-10 px-5 bg-primary hover:bg-primary-dark text-text-main text-sm font-bold transition-colors shadow-sm shadow-primary/20"
               >
                 <span className="material-symbols-outlined">add</span> Add New Product
               </button>
             )}
           </header>

           {currentView === 'overview' && (
             <>
               {/* Stats */}
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm">
                     <div className="flex justify-between items-start mb-2">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Revenue</p>
                        <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full font-medium">+12%</span>
                     </div>
                     <p className="text-3xl font-bold">$12,450</p>
                  </div>
                  <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm">
                     <div className="flex justify-between items-start mb-2">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Listings</p>
                        <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full font-medium">+2 New</span>
                     </div>
                     <p className="text-3xl font-bold">{products.length}</p>
                  </div>
                  <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm ring-1 ring-primary/20">
                     <div className="flex justify-between items-start mb-2">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Pending Orders</p>
                        <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs px-2 py-1 rounded-full font-medium">Needs Action</span>
                     </div>
                     <p className="text-3xl font-bold">5</p>
                     <p className="text-sm text-primary-dark dark:text-primary mt-1 font-medium">5 ready to ship</p>
                  </div>
                  <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 border border-border-light dark:border-border-dark shadow-sm">
                     <div className="flex justify-between items-start mb-2">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Month's Revenue</p>
                        <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded-full font-medium">+8%</span>
                     </div>
                     <p className="text-3xl font-bold">$3,200</p>
                  </div>
               </div>

               {/* Chart */}
               <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6 mb-8">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                       <h3 className="text-lg font-bold">Sales Performance</h3>
                       <p className="text-sm text-slate-500 dark:text-slate-400">Revenue trends over the last 30 days</p>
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
                 <div className="p-5 border-b border-border-light dark:border-border-dark flex justify-between items-center">
                    <h3 className="text-lg font-bold">Recent Orders</h3>
                    <button onClick={() => setCurrentView('orders')} className="text-sm font-medium text-primary-dark dark:text-primary hover:underline">View All</button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                       <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50">
                          <tr>
                             <th className="px-6 py-3 font-medium">Order ID</th>
                             <th className="px-6 py-3 font-medium">Customer</th>
                             <th className="px-6 py-3 font-medium">Date</th>
                             <th className="px-6 py-3 font-medium">Status</th>
                             <th className="px-6 py-3 font-medium text-right">Total</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-border-light dark:divide-border-dark">
                          {DASHBOARD_ORDERS.slice(0, 3).map(order => (
                             <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                                <td className="px-6 py-4 font-medium">{order.id}</td>
                                <td className="px-6 py-4">
                                   <div className="flex items-center gap-2">
                                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${order.customerColor}`}>{order.customerInitials}</div>
                                      {order.customerName}
                                   </div>
                                </td>
                                <td className="px-6 py-4 text-slate-500">{order.date}</td>
                                <td className="px-6 py-4">
                                   <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                                      <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'Pending' ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                                      {order.status}
                                   </span>
                                </td>
                                <td className="px-6 py-4 text-right font-medium">${order.total.toFixed(2)}</td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
              </div>
             </>
           )}

           {currentView === 'inventory' && (
             <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden flex flex-col">
               <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50">
                       <tr>
                          <th className="px-6 py-3 font-medium">Product</th>
                          <th className="px-6 py-3 font-medium">Category</th>
                          <th className="px-6 py-3 font-medium">Price</th>
                          <th className="px-6 py-3 font-medium">Stock Status</th>
                          <th className="px-6 py-3 font-medium text-right">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-border-light dark:divide-border-dark">
                       {products.map(product => (
                          <tr key={product.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                             <td className="px-6 py-4">
                               <div className="flex items-center gap-3">
                                 <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                 <span className="font-medium">{product.name}</span>
                               </div>
                             </td>
                             <td className="px-6 py-4 text-slate-500">{product.category}</td>
                             <td className="px-6 py-4 font-medium">${product.price.toFixed(2)} / {product.unit}</td>
                             <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${product.stock === '0' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                   {product.stock === '0' ? 'Out of Stock' : (product.stock || 'In Stock')}
                                </span>
                             </td>
                             <td className="px-6 py-4 text-right">
                               <div className="flex items-center justify-end gap-2">
                                 <button onClick={() => handleOpenModal(product)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                                   <span className="material-symbols-outlined text-[18px]">edit</span>
                                 </button>
                                 <button onClick={() => handleDeleteProduct(product.id)} className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-600 dark:text-slate-400 hover:text-red-500 transition-colors">
                                   <span className="material-symbols-outlined text-[18px]">delete</span>
                                 </button>
                               </div>
                             </td>
                          </tr>
                       ))}
                       {products.length === 0 && (
                          <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                              No products found. Add some to get started!
                            </td>
                          </tr>
                       )}
                    </tbody>
                 </table>
               </div>
             </div>
           )}

           {/* Placeholder for other views */}
           {(currentView === 'orders' || currentView === 'analytics') && (
              <div className="flex items-center justify-center h-64 bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark border-dashed">
                <div className="text-center">
                  <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">construction</span>
                  <p className="text-slate-500">This module is under construction.</p>
                </div>
              </div>
           )}

        </div>
      </main>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl border border-border-light dark:border-border-dark flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-border-light dark:border-border-dark flex justify-between items-center">
              <h3 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 overflow-y-auto">
              <form id="productForm" onSubmit={handleSaveProduct} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Product Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-black/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-black/20"
                    >
                      <option>Vegetables</option>
                      <option>Fruits</option>
                      <option>Dairy & Eggs</option>
                      <option>Herbs</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Stock Status</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 50 lbs"
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: e.target.value})}
                      className="w-full rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-black/20"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Price</label>
                    <input 
                      type="number" 
                      step="0.01"
                      required
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value)})}
                      className="w-full rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-black/20"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Unit</label>
                    <input 
                      type="text" 
                      required
                      placeholder="lb, kg, bunch"
                      value={formData.unit}
                      onChange={(e) => setFormData({...formData, unit: e.target.value})}
                      className="w-full rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-black/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Image URL</label>
                  <input 
                    type="text" 
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    className="w-full rounded-lg border-border-light dark:border-border-dark bg-background-light dark:bg-black/20"
                  />
                  {formData.image && (
                    <div className="mt-2 h-32 w-full bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-border-light dark:border-border-dark flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-border-light dark:border-border-dark font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button 
                type="submit"
                form="productForm"
                className="px-4 py-2 rounded-lg bg-primary text-text-main font-bold hover:bg-primary-dark transition-colors"
              >
                {editingProduct ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;