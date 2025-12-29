import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Leaf, Truck, Handshake, Search } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { productsAPI } from '../services/api';
import { useFavorites } from '../contexts/FavoritesContext';
import ProductCarousel from '../components/ProductCarousel';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll({ sort: '-createdAt', limit: 12 });
      // Support both { data: [...] } and { products: [...] }
      const raw = response.data?.products || response.data?.data || [];
      const mapped = (raw || []).map((p: any) => ({
        id: p._id || p.id,
        name: p.name,
        farmName: p.farmName || p.farmer?.farmDetails?.farmName || p.farmer?.name || '—',
        price: Number(p.price) || 0,
        unit: p.unit || '',
        image: (p.images && p.images[0]) || '/placeholder.png',
        category: p.category || '',
        isOrganic: !!p.isOrganic,
        isSale: !!p.isSale
      }));
      setFeaturedProducts(mapped);
    } catch (error) {
      console.error('Error fetching featured products:', error);
      toast.error('Failed to load featured products');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const term = searchTerm.trim();
    if (!term) {
      toast.error('Please enter a search term');
      return;
    }
    navigate(`/shop?search=${encodeURIComponent(term)}`);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center" 
            style={{ 
              backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAy-wysAGdmgGbLgEwcmvQeibbVDp4z2d982tla0looti0HYZ248OnBDQPmAM403NqIXB_X1WfgoRQSFhc4a4q848PobdYpRjxRqkCDDozo95HjDtvX34F8eL2AtCKFK928rNe9ZwqD_LZsv-iFPlbIGiyCsWTj44oncat4qz3ajBRYZ1RKdyPOTPPFFDnlPWF-JEV_wpRUtWdmpgxyOzwE_cbmQMHztY7sLQEv0s1E2SoYyL5NmPkq7KMCK_FwfyZUGQRgu2frzzs")' 
            }}
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight mb-4 drop-shadow-md">
            Fresh from the Farm <br className="hidden md:block" />to Your Table
          </h1>
          <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mb-10 drop-shadow-sm">
            Support Local Agriculture and eat healthy. Direct access to organic produce from farmers you can trust.
          </p>
          <div className="w-full max-w-2xl">
            <div className="relative flex items-center w-full h-14 md:h-16 rounded-full shadow-lg bg-white dark:bg-surface-dark overflow-hidden group focus-within:ring-2 focus-within:ring-primary transition-all">
              <div className="pl-6 pr-3 text-text-muted">
                <Search className="w-5 h-5" />
              </div>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
                className="w-full h-full bg-transparent border-none text-text-main dark:text-white placeholder:text-gray-400 focus:ring-0 text-base md:text-lg" 
                placeholder="Search for fresh produce, farmers, or categories..." 
              />
              <div className="pr-2">
                <button 
                  onClick={handleSearch}
                  className="h-10 md:h-12 px-6 md:px-8 bg-primary hover:bg-green-500 text-text-main font-bold rounded-full transition-colors flex items-center justify-center"
                >
                  Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white dark:bg-surface-dark border-b border-border-light dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-background-light dark:hover:bg-background-dark transition-colors">
              <div className="p-3 bg-primary/10 rounded-full text-primary shrink-0">
                <Leaf className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-1">100% Organic</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Certified organic produce directly from verified local farmers.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-background-light dark:hover:bg-background-dark transition-colors">
              <div className="p-3 bg-primary/10 rounded-full text-primary shrink-0">
                <Truck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-1">Next Day Delivery</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Farm to table in less than 24 hours guaranteed for maximum freshness.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-background-light dark:hover:bg-background-dark transition-colors">
              <div className="p-3 bg-primary/10 rounded-full text-primary shrink-0">
                <Handshake className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-1">Fair Trade</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">We ensure farmers get a fair price for their hard work and produce.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-2xl font-bold text-text-main dark:text-white">Browse by Category</h2>
          <Link to="/shop" className="text-primary font-semibold hover:underline flex items-center gap-1">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <Link key={idx} to="/shop" className="group flex flex-col items-center gap-3 p-4 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark hover:border-primary hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                {cat.isViewAll ? (
                   <span className="material-symbols-outlined text-3xl text-primary">grid_view</span>
                ) : (
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                )}
              </div>
              <span className="font-semibold text-center text-text-main dark:text-white">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <ProductCarousel 
        products={featuredProducts}
        title="Fresh Harvest this Week"
        // If ProductCarousel supports action handlers, pass them through
        // onAddToCart={(product) => cartAPI.add(product._id)}
        // onToggleFavorite={(product) => toggleFavorite(product._id, product.name)}
        loading={loading}
      />

      {/* Farmer Spotlight */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-primary/5 dark:bg-primary/5 border border-primary/10 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1 text-center md:text-left">
                <div className="inline-block bg-white dark:bg-surface-dark px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-primary mb-4 border border-primary/20">Farmer of the Month</div>
                <h2 className="text-3xl font-bold text-text-main dark:text-white mb-4">Sarah Jenkins</h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">Specializing in Heirloom Carrots and Root Vegetables. Sarah has been farming organically for over 15 years in the Hudson Valley, dedicated to sustainable soil practices.</p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
                  <span className="px-3 py-1 bg-white dark:bg-surface-dark rounded-md text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1 border border-gray-200 dark:border-gray-700">
                    <span className="material-symbols-outlined text-base text-primary">verified</span> Verified
                  </span>
                  <span className="px-3 py-1 bg-white dark:bg-surface-dark rounded-md text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1 border border-gray-200 dark:border-gray-700">
                    <span className="material-symbols-outlined text-base text-yellow-500">star</span> 4.9 Rating
                  </span>
                </div>
                <button className="px-6 py-3 bg-text-main dark:bg-white text-white dark:text-text-main rounded-lg font-bold hover:bg-primary dark:hover:bg-primary transition-colors">
                  Visit Sarah's Farm Store
                </button>
              </div>
              <div className="flex-1 w-full max-w-md">
                <div className="aspect-square rounded-2xl overflow-hidden border-4 border-white dark:border-surface-dark shadow-xl">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu4LUn7lQTPybvw8yTAc9OxGBKUpE9rRWoC94JgyWj-_IZkp8kXpBkyO8xKrEuGT8qWrE7BPp-UsVB8RdeW13dEDJ9TsY9mWy9aaQmKTXfNb7gQSp1lwCvFh25UWDBpZPxEV3U3VXTjGR9Ox5obJKO_o0alqj-ppNoZ45zPyyH2pJhQIOWq_OvrO0zX05W1OS3OmERefyaEZ3uz_s9D0QYc9qd7CjH6qnAc68aOYNTnI1I36gGCEFqAPaoDV5sHqCt37KQf0u5rJs" alt="Farmer Sarah" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 bg-white dark:bg-surface-dark border-t border-border-light dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-text-main dark:text-white mb-2">Join the Community</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto">Get notified about fresh harvests, seasonal specials, and stories from our farmers.</p>
          <form className="max-w-md mx-auto flex gap-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 rounded-lg border-gray-300 dark:border-gray-600 bg-white dark:bg-surface-dark text-text-main dark:text-white focus:ring-primary focus:border-primary px-4 py-3"
            />
            <button className="bg-primary text-text-main font-bold px-6 py-3 rounded-lg hover:bg-green-500 transition-colors">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;