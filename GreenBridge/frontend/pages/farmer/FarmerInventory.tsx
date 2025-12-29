import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import FarmerLayout from '../../components/farmer/FarmerLayout';
import { productsAPI } from '../../services/api';
import { Product } from '../../types';

const FarmerInventory = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getMyProducts();
      setProducts(response.data?.products || []);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setError('Failed to load products');
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const loadingToast = toast.loading('Deleting product...');
      try {
        await productsAPI.delete(id);
        await fetchProducts(); // Refetch to update the list
        toast.success('Product deleted successfully!', { id: loadingToast });
      } catch (error) {
        console.error('Failed to delete product:', error);
        toast.error('Failed to delete product', { id: loadingToast });
      }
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
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Product Management</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Manage your listings and stock levels.</p>
          </div>
          <button 
            onClick={() => navigate('/dashboard/inventory/add')}
            className="flex items-center gap-2 justify-center rounded-lg h-10 px-5 bg-primary hover:bg-primary-dark text-text-main text-sm font-bold transition-colors shadow-sm shadow-primary/20"
          >
            <Plus className="w-5 h-5" /> Add New Product
          </button>
        </header>

        {/* Products Table */}
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm overflow-hidden flex flex-col">
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="inline-block min-w-full align-middle">
              <table className="min-w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Product</th>
                    <th className="px-4 sm:px-6 py-3 font-medium whitespace-nowrap">Category</th>
                  <th className="px-6 py-3 font-medium">Price</th>
                  <th className="px-6 py-3 font-medium">Stock</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light dark:divide-border-dark">
                {products.map(product => (
                  <tr key={product._id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={product.images?.[0] || '/placeholder.png'} 
                          alt={product.name} 
                          className="w-10 h-10 rounded-lg object-cover bg-gray-100" 
                        />
                        <div>
                          <p className="font-medium">{product.name}</p>
                          {product.isOrganic && (
                            <span className="text-xs text-green-600 dark:text-green-400">Organic</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{product.category}</td>
                    <td className="px-6 py-4 font-medium">${product.price.toFixed(2)} / {product.unit}</td>
                    <td className="px-6 py-4">{product.stock || 0} {product.unit}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        (product.stock || 0) === 0 
                          ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' 
                          : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                      }`}>
                        {(product.stock || 0) === 0 ? 'Out of Stock' : 'In Stock'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => navigate(`/dashboard/inventory/edit/${product._id}`)} 
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
                          title="Edit product"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product._id)} 
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-600 dark:text-slate-400 hover:text-red-500 transition-colors"
                          title="Delete product"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                      No products found. Add some to get started!
                    </td>
                  </tr>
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

export default FarmerInventory;
