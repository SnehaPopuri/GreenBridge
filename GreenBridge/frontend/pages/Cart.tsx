import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, Truck, Lock } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, loading, updateQuantity, removeFromCart, getCartTotal } = useCart();

  const handleUpdateQuantity = async (productId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    try {
      await updateQuantity(productId, newQuantity);
      toast.success('Quantity updated');
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const handleRemove = async (productId: string) => {
    try {
      await removeFromCart(productId);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const subtotal = getCartTotal();
  const tax = subtotal * 0.08;
  const shipping = subtotal >= 50 ? 0 : 5;
  const total = subtotal + tax + shipping;

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded" />
          <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded" />
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-20 text-center">
        <ShoppingBag className="w-20 h-20 mx-auto mb-6 text-gray-300 dark:text-gray-600" />
        <h1 className="text-3xl font-bold text-text-main dark:text-white mb-3">Your cart is empty</h1>
        <p className="text-text-muted mb-8">Add some fresh produce to get started!</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-12">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-black text-text-main dark:text-white mb-2">Your Cart</h1>
        <p className="text-text-muted flex items-center gap-2">
          <Truck className="w-4 h-4" />
          Free shipping on orders over $50
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="flex-1 w-full flex flex-col gap-6">
          <div className="hidden sm:flex justify-between border-b border-border-light dark:border-border-dark pb-2 text-sm text-text-muted font-medium uppercase tracking-wider">
            <span>Product</span>
            <div className="flex gap-16 mr-12">
              <span>Quantity</span>
              <span>Total</span>
            </div>
          </div>
          
          {cart.map((item) => (
            <div
              key={item.product._id}
              className="flex flex-col sm:flex-row gap-4 sm:items-center bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm border border-border-light dark:border-border-dark"
            >
              <div className="flex items-start gap-4 flex-1">
                <img
                  src={item.product.images?.[0] || '/placeholder.png'}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-lg object-cover bg-gray-100"
                />
                <div>
                  <Link to={`/product/${item.product._id}`}>
                    <h3 className="font-bold text-text-main dark:text-white text-lg hover:text-primary transition-colors">
                      {item.product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-text-muted">{item.product.category}</p>
                  <p className="text-xs text-text-muted mt-1">${item.product.price.toFixed(2)} / {item.product.unit}</p>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-12 w-full sm:w-auto mt-2 sm:mt-0">
                <div className="flex items-center border border-border-light dark:border-border-dark rounded-lg">
                  <button
                    onClick={() => handleUpdateQuantity(item.product._id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="w-8 h-8 flex items-center justify-center hover:bg-background-light dark:hover:bg-background-dark disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => handleUpdateQuantity(item.product._id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                    className="w-8 h-8 flex items-center justify-center hover:bg-background-light dark:hover:bg-background-dark disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-6 min-w-[80px] justify-end">
                  <span className="font-bold text-lg">${(item.product.price * item.quantity).toFixed(2)}</span>
                  <button
                    onClick={() => handleRemove(item.product._id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          
          <div className="pt-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-medium text-text-muted hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Continue Shopping
            </Link>
          </div>
        </div>

        <div className="w-full lg:w-[380px] shrink-0">
          <div className="sticky top-24 bg-white dark:bg-surface-dark rounded-xl shadow-sm border border-border-light dark:border-border-dark p-6">
            <h2 className="text-xl font-bold mb-6 text-text-main dark:text-white">Order Summary</h2>
            <div className="space-y-4 mb-6 pb-6 border-b border-border-light dark:border-border-dark">
              <div className="flex justify-between text-text-muted">
                <span>Subtotal</span>
                <span className="text-text-main dark:text-white font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Shipping</span>
                <span className="text-text-main dark:text-white font-medium">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-text-muted">
                <span>Tax (8%)</span>
                <span className="text-text-main dark:text-white font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-bold">Total</span>
              <span className="text-2xl font-black">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary hover:bg-green-400 text-black font-bold py-3.5 rounded-lg text-base shadow-md transition-all flex items-center justify-center gap-2"
            >
              Proceed to Checkout
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </button>
            <div className="mt-6 flex flex-col gap-3 items-center text-center">
              <div className="flex items-center gap-2 text-xs text-text-muted">
                <Lock className="w-4 h-4" /> Secure Checkout
              </div>
              <div className="text-[10px] text-gray-400">
                By proceeding, you agree to our Terms of Service and Privacy Policy.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
