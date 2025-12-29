import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  MapPin, 
  Star, 
  Award, 
  Package, 
  ShoppingCart, 
  Heart,
  Leaf,
  TrendingUp,
  Users,
  CheckCircle,
  Mail,
  Phone
} from 'lucide-react';
import { farmersAPI } from '../services/api';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';

const FarmerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [farmer, setFarmer] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const loadMoreRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (id) {
      fetchFarmerDetails();
    }
  }, [id]);

  const fetchFarmerDetails = async (pageNum: number = 1, append: boolean = false) => {
    try {
      if (pageNum === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }

      const response = await farmersAPI.getById(id!, {
        page: pageNum,
        limit: 8 // 2 rows × 4 columns
      });
      const farmerData = response.data?.data?.farmer;
      const newProducts = response.data?.data?.products || [];
      const pagination = response.data?.data?.pagination;

      setFarmer(farmerData);
      
      if (append) {
        setProducts(prev => [...prev, ...newProducts]);
      } else {
        setProducts(newProducts);
      }

      setHasMore(pagination?.page < pagination?.pages);
    } catch (error) {
      console.error('Error fetching farmer details:', error);
      toast.error('Failed to load farmer details');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !loadingMore) {
          const nextPage = page + 1;
          setPage(nextPage);
          fetchFarmerDetails(nextPage, true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = loadMoreRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasMore, loading, loadingMore, page, id]);

  const isInCart = (productId: string) => {
    return cart.some((item) => item.product._id === productId);
  };

  const handleAddToCart = async (
    e: React.MouseEvent,
    productId: string,
    productName: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await addToCart(productId, 1);
      toast.success(`${productName} added to cart!`);
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  const handleBuyNow = async (
    e: React.MouseEvent,
    productId: string,
    productName: string
  ) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (!isInCart(productId)) {
        await addToCart(productId, 1);
        toast.success(`${productName} added to cart!`);
      }
      navigate('/cart');
    } catch (error) {
      toast.error('Failed to process');
    }
  };

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="animate-pulse space-y-8">
            <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-64" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-xl h-96" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!farmer) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-text-muted text-lg mb-4">Farmer not found</p>
          <Link
            to="/farmers"
            className="px-6 py-2 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
          >
            Back to Farmers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Hero Section with Farmer Info */}
      <div className="bg-gradient-to-r from-primary to-green-500 text-text-main">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex mb-6 text-sm font-medium text-text-main/80">
            <ol className="inline-flex items-center space-x-2">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><span className="text-text-main/60">/</span></li>
              <li><Link to="/farmers" className="hover:text-white transition-colors">Farmers</Link></li>
              <li><span className="text-text-main/60">/</span></li>
              <li aria-current="page" className="text-white font-semibold">{farmer.name}</li>
            </ol>
          </nav>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Farmer Avatar */}
            <div className="relative">
              {farmer.profileImage ? (
                <img
                  src={farmer.profileImage}
                  alt={farmer.name}
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-xl"
                />
              ) : (
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-6xl font-bold border-4 border-white shadow-xl">
                  {farmer.name?.charAt(0)}
                </div>
              )}
              <span className="absolute bottom-2 right-2 bg-white text-primary px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
                <CheckCircle className="w-3 h-3" />
                VERIFIED
              </span>
            </div>

            {/* Farmer Info */}
            <div className="flex-1">
              <h1 className="text-4xl md:text-5xl font-black mb-3">{farmer.name}</h1>
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span className="text-lg">{farmer.location || farmer.farmDetails?.location || 'Local Farm'}</span>
                </div>
                <div className="flex items-center gap-2 bg-yellow-400 text-text-main px-3 py-1 rounded-full">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-bold">{farmer.stats?.averageRating || '4.8'}</span>
                </div>
              </div>
              <p className="text-lg text-text-main/90 mb-6 max-w-3xl">
                {farmer.bio || farmer.farmDetails?.description || 'Dedicated to providing fresh, quality produce with sustainable farming practices.'}
              </p>
              
              {/* Contact Info */}
              <div className="flex flex-wrap gap-4">
                {farmer.email && (
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{farmer.email}</span>
                  </div>
                )}
                {farmer.phone && (
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">{farmer.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white dark:bg-surface-dark border-b border-border-light dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-text-main dark:text-white mb-1">
                {farmer.stats?.totalProducts || products.length}
              </div>
              <div className="text-sm text-text-muted">Products</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-3xl font-bold text-text-main dark:text-white mb-1">
                {farmer.stats?.organicPercentage || '95'}%
              </div>
              <div className="text-sm text-text-muted">Organic</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-3xl font-bold text-text-main dark:text-white mb-1">
                {farmer.stats?.categories?.length || 5}+
              </div>
              <div className="text-sm text-text-muted">Categories</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-3xl font-bold text-text-main dark:text-white mb-1">
                1.2K+
              </div>
              <div className="text-sm text-text-muted">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-text-main dark:text-white mb-2">
              Products from {farmer.name}
            </h2>
            <p className="text-text-muted">
              Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Category Filter */}
          {farmer.stats?.categories && farmer.stats.categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                  selectedCategory === 'all'
                    ? 'bg-primary text-text-main'
                    : 'bg-white dark:bg-surface-dark text-text-main dark:text-white border border-border-light dark:border-border-dark hover:border-primary'
                }`}
              >
                All
              </button>
              {farmer.stats.categories.map((category: string) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                    selectedCategory === category
                      ? 'bg-primary text-text-main'
                      : 'bg-white dark:bg-surface-dark text-text-main dark:text-white border border-border-light dark:border-border-dark hover:border-primary'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
            <p className="text-text-muted text-lg mb-4">No products found in this category</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="px-6 py-2 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
            >
              View All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="group bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden border border-border-light dark:border-border-dark hover:shadow-xl transition-all flex flex-col"
              >
                <Link
                  to={`/product/${product._id}`}
                  className="relative overflow-hidden bg-gray-100 aspect-square block"
                >
                  <img
                    src={product.images?.[0] || '/placeholder.png'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.isOrganic && (
                    <span className="absolute top-3 left-3 bg-green-500 text-text-main text-xs font-bold px-2 py-1 rounded-full shadow-md">
                      Organic
                    </span>
                  )}
                  {product.isLocal && (
                    <span className="absolute top-3 right-3 bg-primary text-text-main text-xs font-bold px-2 py-1 rounded-full shadow-md">
                      Local
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFavorite(product._id, product.name);
                    }}
                    className={`absolute top-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all p-2 rounded-full shadow-lg ${
                      isFavorite(product._id)
                        ? 'bg-red-50 dark:bg-red-900/30 opacity-100'
                        : 'bg-white dark:bg-surface-dark hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Heart 
                      className={`w-5 h-5 transition-colors ${
                        isFavorite(product._id)
                          ? 'text-red-500 fill-red-500'
                          : 'text-gray-600 dark:text-gray-300 hover:text-red-500'
                      }`}
                    />
                  </button>
                </Link>
                <div className="p-4 flex-1 flex flex-col">
                  <Link to={`/product/${product._id}`}>
                    <h3 className="font-bold text-text-main dark:text-white mb-1 line-clamp-2 hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-text-muted mb-3">
                    {product.category}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-bold text-text-main dark:text-white">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-sm text-text-muted">
                        /{product.unit}
                      </span>
                    </div>
                    {isInCart(product._id) ? (
                      <button
                        disabled
                        className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-700 cursor-not-allowed"
                        title="Already in Cart"
                      >
                        <ShoppingCart className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                      </button>
                    ) : (
                      <button
                        onClick={(e) =>
                          handleAddToCart(e, product._id, product.name)
                        }
                        disabled={product.stock === 0}
                        className="p-2.5 rounded-lg bg-primary hover:bg-green-500 text-text-main transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                        title="Add to Cart"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    {product.stock > 0 ? (
                      <span className="text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                        In Stock ({product.stock})
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-full">
                        Out of Stock
                      </span>
                    )}
                  </div>
                  <div className="mt-auto">
                    <button
                      onClick={(e) =>
                        handleBuyNow(e, product._id, product.name)
                      }
                      disabled={product.stock === 0}
                      className="w-full bg-primary hover:bg-green-500 text-text-main px-4 py-2.5 rounded-lg font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {/* Load More Trigger */}
            {!loading && filteredProducts.length > 0 && selectedCategory === 'all' && (
              <div ref={loadMoreRef} className="col-span-full py-8 flex justify-center">
                {loadingMore && (
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-text-muted">Loading more products...</span>
                  </div>
                )}
                {!hasMore && !loadingMore && (
                  <div className="text-center">
                    <p className="text-text-muted">You have reached the end of the products</p>
                  </div>
                )}
              </div>
            )}          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerDetails;
