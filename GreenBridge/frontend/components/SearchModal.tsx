import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, X, Loader2 } from "lucide-react";
import { productsAPI } from "../services/api";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [searchInput, setSearchInput] = useState("");
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Debounce search - wait 500ms after user stops typing
  useEffect(() => {
    if (!searchInput.trim()) {
      setProducts([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const response = await productsAPI.getAll({
          search: searchInput,
          limit: 8,
        });
        setProducts(response.data?.products || []);
        setHasSearched(true);
      } catch (error) {
        console.error("Search failed:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setSearchInput("");
      setProducts([]);
      setHasSearched(false);
      setLoading(false);
    }
  }, [isOpen]);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-4 animate-in fade-in duration-200">

      {/* Modal */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-surface-dark rounded-2xl shadow-2xl border border-border-light dark:border-border-dark overflow-hidden animate-in slide-in-from-top-4 duration-300">
        {/* Search Input */}
        <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-primary/10 via-green-50 to-primary/5 dark:from-primary/20 dark:via-surface-dark dark:to-primary/10 border-b border-border-light dark:border-border-dark">
            <Search className="w-5 h-5 text-primary" />
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search for fresh produce, dairy, and more..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              autoFocus
              className="w-full px-4 py-3 bg-white dark:bg-gray-800 text-text-main dark:text-white placeholder:text-text-muted/70 rounded-lg border-2 border-transparent focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-200 text-base font-medium shadow-sm outline-none"
            />
          </div>
          {searchInput && (
            <button
              onClick={() => setSearchInput("")}
              className="p-2.5 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-all hover:scale-105 group"
              title="Clear search"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2.5 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-all hover:scale-105 group"
            title="Close (Esc)"
            aria-label="Close search modal"
          >
            <X className="w-5 h-5 text-text-muted group-hover:text-text-main transition-colors" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[65vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
              <p className="text-text-muted font-medium">Searching products...</p>
            </div>
          ) : hasSearched && products.length === 0 ? (
            <div className="text-center py-20 px-6">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-text-muted" />
              </div>
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-2">
                No products found
              </h3>
              <p className="text-text-muted">
                Try searching with different keywords or{" "}
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="text-primary hover:underline font-medium"
                >
                  browse all products
                </Link>
              </p>
            </div>
          ) : !hasSearched ? (
            <div className="text-center py-20 px-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-green-100 dark:from-primary/20 dark:to-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-2">
                Find Fresh Products
              </h3>
              <p className="text-text-muted max-w-sm mx-auto">
                Search for vegetables, fruits, dairy, and more from local farmers
              </p>
              <div className="flex items-center justify-center gap-2 mt-6 text-xs text-text-muted">
                <kbd className="px-2 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded font-mono">
                  Esc
                </kbd>
                <span>to close</span>
              </div>
            </div>
          ) : (
            <div className="p-5 space-y-3">
              {products.map((product, index) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  onClick={onClose}
                  className="flex items-center gap-5 p-4 rounded-xl hover:bg-gradient-to-r hover:from-primary/5 hover:to-green-50/50 dark:hover:from-primary/10 dark:hover:to-gray-800/50 transition-all duration-200 border border-transparent hover:border-primary/20 dark:hover:border-primary/30 group animate-in fade-in slide-in-from-bottom-2"
                  style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'backwards' }}
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={product.images?.[0] || "/placeholder.png"}
                      alt={product.name}
                      className="w-20 h-20 object-cover rounded-xl shadow-sm group-hover:shadow-md transition-shadow"
                    />
                    {product.isOrganic && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-text-main dark:text-white group-hover:text-primary transition-colors truncate mb-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-text-muted truncate mb-2">
                      {product.category}
                    </p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold text-primary">
                          ${product.price.toFixed(2)}
                        </span>
                        <span className="text-sm text-text-muted">
                          /{product.unit}
                        </span>
                      </div>
                      {product.isLocal && (
                        <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2.5 py-1 rounded-full font-medium">
                          🏡 Local
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    {product.stock > 0 ? (
                      <span className="text-xs font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-3 py-1.5 rounded-full whitespace-nowrap">
                        ✓ In Stock
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 px-3 py-1.5 rounded-full whitespace-nowrap">
                        Out of Stock
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {products.length > 0 && (
          <div className="p-5 border-t border-border-light dark:border-border-dark bg-gradient-to-r from-gray-50 to-primary/5 dark:from-gray-800/50 dark:to-primary/5">
            <Link
              to={`/shop?search=${encodeURIComponent(searchInput)}`}
              onClick={onClose}
              className="group block w-full text-center py-3.5 bg-gradient-to-r from-primary to-green-500 hover:from-green-500 hover:to-primary text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] transform"
            >
              <span className="flex items-center justify-center gap-2">
                View All Results
                <span className="text-sm font-normal opacity-90">
                  for "{searchInput.length > 20 ? searchInput.slice(0, 20) + '...' : searchInput}"
                </span>
              </span>
            </Link>
            <p className="text-center text-xs text-text-muted mt-3">
              Showing {products.length} of matching products
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchModal;
