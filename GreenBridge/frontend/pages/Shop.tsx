import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Filter, Search, X, ShoppingCart, Heart } from "lucide-react";
import { productsAPI } from "../services/api";
import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../contexts/FavoritesContext";
import PriceRangeSlider from "../components/PriceRangeSlider";
import CustomDropdown from "../components/CustomDropdown";

const Shop = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { cart, addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const loadMoreRef = React.useRef<HTMLDivElement>(null);
  
  // Separate state for immediate search input display
  const [searchInput, setSearchInput] = useState("");

  const [filters, setFilters] = useState({
    category: "",
    minPrice: 0,
    maxPrice: 50,
    isOrganic: false,
    isLocal: false,
    search: "",
    sort: "-createdAt",
  });

  // Initialize search from URL params
  useEffect(() => {
    const searchParam = searchParams.get("search");
    if (searchParam) {
      setSearchInput(searchParam);
      setFilters((prev) => ({ ...prev, search: searchParam }));
    }
  }, [searchParams]);

  const categories = [
    "Vegetables",
    "Fruits",
    "Dairy & Eggs",
    "Herbs",
    "Grains & Legumes",
  ];

  const sortOptions = [
    { value: "-createdAt", label: "Newest First" },
    { value: "price", label: "Price: Low to High" },
    { value: "-price", label: "Price: High to Low" },
    { value: "name", label: "Name: A-Z" },
  ];

  // Debounce search input - update filters.search after 500ms of no typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        search: searchInput,
      }));
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchProducts = useCallback(
    async (pageNum: number = 1, append: boolean = false) => {
      try {
        if (pageNum === 1) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }

        const params: any = {
          sort: filters.sort,
          page: pageNum,
          limit: 9, // 3 rows × 3 columns
        };

        if (filters.category) params.category = filters.category;
        if (filters.minPrice > 0) params.minPrice = filters.minPrice;
        if (filters.maxPrice < 50) params.maxPrice = filters.maxPrice;
        if (filters.isOrganic) params.isOrganic = true;
        if (filters.isLocal) params.isLocal = true;
        if (filters.search) params.search = filters.search;

        const response = await productsAPI.getAll(params);
        const newProducts = response.data?.products || [];
        const pagination = response.data?.pagination;

        if (append) {
          setProducts((prev) => [...prev, ...newProducts]);
        } else {
          setProducts(newProducts);
        }

        setHasMore(pagination?.page < pagination?.pages);
      } catch (error) {
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchProducts(1, false);
  }, [
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    filters.isOrganic,
    filters.isLocal,
    filters.search,
    filters.sort,
  ]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !loadingMore) {
          const nextPage = page + 1;
          setPage(nextPage);
          fetchProducts(nextPage, true);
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
  }, [hasMore, loading, loadingMore, page, fetchProducts]);

  const handleCategoryChange = (category: string) => {
    setFilters({
      ...filters,
      category: filters.category === category ? "" : category,
    });
  };

  const handlePriceChange = useCallback((min: number, max: number) => {
    setFilters((prev) => ({
      ...prev,
      minPrice: min,
      maxPrice: max,
    }));
  }, []);

  const clearFilters = () => {
    setSearchInput(""); // Clear search input
    setFilters({
      category: "",
      minPrice: 0,
      maxPrice: 50,
      isOrganic: false,
      isLocal: false,
      search: "",
      sort: "-createdAt",
    });
    setPage(1);
    setHasMore(true);
  };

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
      toast.error("Failed to add to cart");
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
      navigate("/cart");
    } catch (error) {
      toast.error("Failed to process");
    }
  };

  const filterSection = (
    <div className="space-y-8">
      {/* Search */}
      <div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-text-main dark:text-white"
          />
          {searchInput && (
            <button
              onClick={() => setSearchInput("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Price Range */}
      <PriceRangeSlider
        min={0}
        max={50}
        defaultMinValue={filters.minPrice}
        defaultMaxValue={filters.maxPrice}
        onChange={handlePriceChange}
      />

      {/* Categories */}
      <div className="pt-6 border-t border-border-light dark:border-border-dark">
        <h3 className="text-lg font-bold mb-4 text-text-main dark:text-white">
          Categories
        </h3>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={filters.category === cat}
                onChange={() => handleCategoryChange(cat)}
                className="w-5 h-5 rounded border-2 border-border-light dark:border-border-dark text-primary focus:ring-primary"
              />
              <span className="text-text-main dark:text-white group-hover:text-primary transition-colors">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Qualities */}
      <div className="pt-6 border-t border-border-light dark:border-border-dark">
        <h3 className="text-lg font-bold mb-4 text-text-main dark:text-white">
          Qualities
        </h3>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.isOrganic}
              onChange={(e) =>
                setFilters({ ...filters, isOrganic: e.target.checked })
              }
              className="w-5 h-5 rounded border-2 border-border-light dark:border-border-dark text-primary focus:ring-primary"
            />
            <span className="text-text-main dark:text-white group-hover:text-primary transition-colors">
              Organic
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={filters.isLocal}
              onChange={(e) =>
                setFilters({ ...filters, isLocal: e.target.checked })
              }
              className="w-5 h-5 rounded border-2 border-border-light dark:border-border-dark text-primary focus:ring-primary"
            />
            <span className="text-text-main dark:text-white group-hover:text-primary transition-colors">
              Local
            </span>
          </label>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={clearFilters}
        className="w-full py-2 px-4 border border-border-light dark:border-border-dark rounded-lg hover:bg-surface-light dark:hover:bg-surface-dark transition-colors text-text-main dark:text-white font-medium"
      >
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <nav
        aria-label="Breadcrumb"
        className="flex mb-6 text-sm font-medium text-text-muted"
      >
        <ol className="inline-flex items-center space-x-2">
          <li>
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li>
            <span className="text-gray-400">/</span>
          </li>
          <li
            aria-current="page"
            className="text-text-main dark:text-white font-semibold"
          >
            Shop
          </li>
        </ol>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:hidden">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center justify-between w-full bg-surface-light dark:bg-surface-dark p-4 rounded-lg border border-border-light dark:border-border-dark"
          >
            <span className="font-bold text-text-main dark:text-white">
              Filters
            </span>
            <Filter className="w-5 h-5 text-primary" />
          </button>
        </div>

        {showMobileFilters && (
          <>
            <div
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setShowMobileFilters(false)}
            />
            <div className="fixed inset-y-0 left-0 w-80 bg-background-light dark:bg-background-dark z-50 overflow-y-auto p-6 lg:hidden">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-text-main dark:text-white">
                  Filters
                </h2>
                <button onClick={() => setShowMobileFilters(false)}>
                  <X className="w-6 h-6 text-text-muted" />
                </button>
              </div>
              {filterSection}
            </div>
          </>
        )}

        <aside className="hidden lg:block w-64 flex-shrink-0">
          {filterSection}
        </aside>

        <main className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-text-main dark:text-white">
                {filters.category || "All Products"}
              </h1>
              <p className="text-text-muted text-sm mt-1">
                Showing {products.length} product
                {products.length !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-text-muted whitespace-nowrap">
                Sort by:
              </span>
              <CustomDropdown
                options={sortOptions}
                value={filters.sort}
                onChange={(value) => setFilters({ ...filters, sort: value })}
              />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-64 mb-4" />
                  <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-3/4 mb-2" />
                  <div className="bg-gray-200 dark:bg-gray-700 h-4 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-text-muted text-lg mb-4">No products found</p>
              <button
                onClick={clearFilters}
                className="px-6 py-2 bg-primary hover:bg-green-500 text-text-main font-semibold rounded-lg transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product._id}
                  className="group bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden border border-border-light dark:border-border-dark hover:shadow-lg transition-all flex flex-col"
                >
                  <Link
                    to={`/product/${product._id}`}
                    className="relative overflow-hidden bg-gray-100 aspect-square block"
                  >
                    <img
                      src={product.images?.[0] || "/placeholder.png"}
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
                        className="w-full bg-primary  hover:bg-green-500 text-text-main px-4 py-2.5 rounded-lg font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                      >
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Load More Trigger */}
              {!loading && products.length > 0 && (
                <div ref={loadMoreRef} className="py-8 flex justify-center">
                  {loadingMore && (
                    <div className="flex items-center mx-auto mt-4 gap-3">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      <span className="text-text-muted">
                        Loading more products...
                      </span>
                    </div>
                  )}
                  {!hasMore && !loadingMore && (
                    <div className="text-center">
                      <p className="text-text-muted">
                        You have reached the end of the products
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
