import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useFavorites } from '../contexts/FavoritesContext';
import { Product } from '../types';
import { cartAPI } from '../services/api';
import toast from 'react-hot-toast';

interface ProductCarouselProps {
  products: Product[];
  title: string;
  onAddToCart?: (product: Product) => Promise<void> | void;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products, title, onAddToCart }) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [addingId, setAddingId] = useState<string | number | null>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const scrollAmount = container.offsetWidth * 0.8;
    const newPosition = direction === 'left' 
      ? Math.max(0, scrollPosition - scrollAmount)
      : Math.min(container.scrollWidth - container.offsetWidth, scrollPosition + scrollAmount);

    container.scrollTo({
      left: newPosition,
      behavior: 'smooth'
    });
    setScrollPosition(newPosition);
  };

  return (
    <section className="py-12 bg-white dark:bg-surface-dark w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-text-main dark:text-white">{title}</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => handleScroll('left')}
              className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
              disabled={scrollPosition === 0}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => handleScroll('right')}
              className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
              disabled={scrollContainerRef.current && scrollPosition >= scrollContainerRef.current.scrollWidth - scrollContainerRef.current.offsetWidth}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div 
          ref={scrollContainerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto"
          onScroll={(e) => setScrollPosition(e.currentTarget.scrollLeft)}
        >
          {products.map((product) => (
            <div key={product.id} className="group bg-background-light dark:bg-surface-dark rounded-xl overflow-hidden border border-border-light dark:border-border-dark hover:border-primary transition-all hover:shadow-lg flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {product.isOrganic && (
                  <div className="absolute top-3 left-3 bg-white dark:bg-black/70 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-text-main dark:text-white">Organic</div>
                )}
                {product.isSale && (
                   <div className="absolute top-3 left-3 bg-primary text-text-main px-2 py-1 rounded text-xs font-bold uppercase tracking-wider">Sale</div>
                )}
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite(String(product.id), product.name);
                  }}
                  className={`absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-all ${
                    isFavorite(String(product.id))
                      ? 'bg-red-50 dark:bg-red-900/30'
                      : 'bg-white dark:bg-background-dark hover:bg-primary hover:text-text-main'
                  }`}
                >
                  <Heart 
                    className={`w-5 h-5 ${
                      isFavorite(String(product.id))
                        ? 'text-red-500 fill-red-500'
                        : 'text-gray-600 dark:text-gray-300'
                    }`}
                  />
                </button>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-lg text-text-main dark:text-white leading-tight">
                      <Link to={`/product/${product.id}`}>{product.name}</Link>
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{product.farmName}</p>
                  </div>
                  <div className="bg-primary/20 text-green-800 dark:text-green-300 px-2 py-1 rounded text-sm font-bold whitespace-nowrap">
                    ${product.price.toFixed(2)} / {product.unit}
                  </div>
                </div>
                <div className="mt-auto pt-4">
                  <button 
                    disabled={addingId === product.id}
                    onClick={async (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      try {
                        setAddingId(product.id);
                        if (onAddToCart) {
                          await onAddToCart(product);
                        } else {
                          await cartAPI.add({ productId: String(product.id), quantity: 1 });
                          toast.success('Added to cart');
                        }
                      } catch (err: any) {
                        const message = err?.response?.data?.message || 'Failed to add to cart';
                        toast.error(message);
                      } finally {
                        setAddingId(null);
                      }
                    }}
                    className="w-full bg-text-main dark:bg-white text-white dark:text-text-main py-2.5 rounded-lg font-semibold hover:bg-primary hover:text-text-main dark:hover:bg-primary transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {addingId === product.id ? 'Adding...' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCarousel;
