import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Plus, X, ImagePlus } from 'lucide-react';
import FarmerLayout from '../../components/farmer/FarmerLayout';
import { productsAPI } from '../../services/api';

const AddEditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(isEditing);
  const [error, setError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    nutritionalInfo: '',
    shippingPolicy: '',
    category: 'Vegetables',
    price: '',
    unit: 'lb',
    stock: '',
    images: [''],
    isOrganic: false,
    isLocal: true,
  });

  useEffect(() => {
    if (isEditing) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setFetchLoading(true);
      const response = await productsAPI.getById(id!);
      const product = response.data?.product;
      
      if (product) {
        setFormData({
          name: product.name || '',
          description: product.description || '',
          nutritionalInfo: product.nutritionalInfo || '',
          shippingPolicy: product.shippingPolicy || '',
          category: product.category || 'Vegetables',
          price: product.price?.toString() || '',
          unit: product.unit || 'lb',
          stock: product.stock?.toString() || '',
          images: product.images && product.images.length > 0 ? product.images : [''],
          isOrganic: product.isOrganic || false,
          isLocal: product.isLocal !== undefined ? product.isLocal : true,
        });
      }
    } catch (error: any) {
      console.error('Failed to fetch product:', error);
      toast.error('Failed to load product details');
      navigate('/dashboard/inventory');
    } finally {
      setFetchLoading(false);
    }
  };

  const handleAddImage = () => {
    setFormData({
      ...formData,
      images: [...formData.images, '']
    });
  };

  const handleRemoveImage = (index: number) => {
    if (formData.images.length === 1) {
      toast.error('At least one image URL is required');
      return;
    }
    const newImages = formData.images.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      images: newImages
    });
  };

  const handleImageChange = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({
      ...formData,
      images: newImages
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim()) {
      setError('Product name is required');
      return;
    }
    if (!formData.description.trim()) {
      setError('Description is required');
      return;
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      setError('Valid price is required');
      return;
    }
    if (!formData.stock || parseInt(formData.stock) < 0) {
      setError('Valid stock quantity is required');
      return;
    }

    // Filter out empty image URLs
    const filteredImages = formData.images.filter(img => img.trim() !== '');
    if (filteredImages.length === 0) {
      setError('At least one image URL is required');
      return;
    }

    const loadingToast = toast.loading(isEditing ? 'Updating product...' : 'Creating product...');
    
    try {
      setLoading(true);
      
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        images: filteredImages
      };

      if (isEditing) {
        await productsAPI.update(id!, productData);
        toast.success('Product updated successfully!', { id: loadingToast });
      } else {
        await productsAPI.create(productData);
        toast.success('Product created successfully!', { id: loadingToast });
      }
      
      navigate('/dashboard/inventory');
    } catch (error: any) {
      console.error('Failed to save product:', error);
      const errorMessage = error.response?.data?.message || 'Failed to save product';
      setError(errorMessage);
      toast.error(errorMessage, { id: loadingToast });
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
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
      <div className="max-w-4xl mx-auto w-full p-6 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard/inventory')}
            className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Inventory</span>
          </button>
          <h2 className="text-3xl font-bold tracking-tight">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {isEditing ? 'Update your product details' : 'Fill in the details to list a new product'}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information Card */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Product Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="e.g., Organic Tomatoes"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="Vegetables">Vegetables</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Dairy & Eggs">Dairy & Eggs</option>
                    <option value="Herbs">Herbs</option>
                    <option value="Grains">Grains</option>
                    <option value="Meat">Meat</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Stock Quantity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Price <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full pl-8 pr-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Unit <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  >
                    <option value="lb">lb (pound)</option>
                    <option value="kg">kg (kilogram)</option>
                    <option value="oz">oz (ounce)</option>
                    <option value="ea">ea (each)</option>
                    <option value="bunch">bunch</option>
                    <option value="box">box</option>
                    <option value="bag">bag</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isOrganic}
                    onChange={(e) => setFormData({ ...formData, isOrganic: e.target.checked })}
                    className="w-5 h-5 rounded border-2 border-border-light dark:border-border-dark text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="text-sm font-medium">Organic Certified</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.isLocal}
                    onChange={(e) => setFormData({ ...formData, isLocal: e.target.checked })}
                    className="w-5 h-5 rounded border-2 border-border-light dark:border-border-dark text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="text-sm font-medium">Local Product</span>
                </label>
              </div>
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Product Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder="Describe your product in detail..."
                />
                <p className="text-xs text-slate-500 mt-1">Maximum 2000 characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Nutritional Information</label>
                <textarea
                  value={formData.nutritionalInfo}
                  onChange={(e) => setFormData({ ...formData, nutritionalInfo: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder="e.g., Calories: 18, Vitamin C: 14mg, Fiber: 1.2g..."
                />
                <p className="text-xs text-slate-500 mt-1">Optional - Add nutritional facts, vitamins, minerals, etc. (Max 1000 characters)</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Shipping Policy</label>
                <textarea
                  value={formData.shippingPolicy}
                  onChange={(e) => setFormData({ ...formData, shippingPolicy: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder="e.g., Ships within 2-3 business days. Local delivery available..."
                />
                <p className="text-xs text-slate-500 mt-1">Optional - Describe your shipping and delivery options (Max 1000 characters)</p>
              </div>
            </div>
          </div>

          {/* Images Card */}
          <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Product Images</h3>
              <button
                type="button"
                onClick={handleAddImage}
                className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Image
              </button>
            </div>

            <div className="space-y-4">
              {formData.images.map((image, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <input
                        type="url"
                        value={image}
                        onChange={(e) => handleImageChange(index, e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-black/20 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    {formData.images.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="p-2.5 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>

                  {/* Image Preview */}
                  {image && (
                    <div className="relative h-48 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                      <img
                        src={image}
                        alt={`Product preview ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.querySelector('.error-placeholder')!.classList.remove('hidden');
                        }}
                      />
                      <div className="error-placeholder hidden absolute inset-0 flex items-center justify-center">
                        <div className="text-center text-slate-500">
                          <ImagePlus className="w-12 h-12 mx-auto mb-2 opacity-50" />
                          <p className="text-sm">Invalid image URL</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-3">
              <span className="text-red-500">*</span> At least one image is required. Paste image URLs from your hosting service.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/dashboard/inventory')}
              disabled={loading}
              className="px-6 py-2.5 rounded-lg border border-border-light dark:border-border-dark font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-lg bg-primary text-text-main font-bold hover:bg-primary-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  {isEditing ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                isEditing ? 'Update Product' : 'Create Product'
              )}
            </button>
          </div>
        </form>
      </div>
    </FarmerLayout>
  );
};

export default AddEditProduct;
