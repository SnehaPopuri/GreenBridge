import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  Search,
  ShoppingCart,
  User,
  LogOut,
  Settings,
  Package,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import SearchModal from "./SearchModal";

const Header = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { getCartItemCount } = useCart();
  const cartCount = getCartItemCount();
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowUserDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setShowUserDropdown(false);
    logout();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-light dark:border-border-dark bg-surface-light/95 dark:bg-background-dark/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Leaf className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
            <h2 className="text-lg font-bold tracking-tight text-text-main dark:text-white">
              GreenBridge
            </h2>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-sm font-medium text-text-main dark:text-white hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="text-sm font-medium text-text-main dark:text-white hover:text-primary transition-colors"
            >
              Shop
            </Link>
            <Link
              to="/farmers"
              className="text-sm font-medium text-text-main dark:text-white hover:text-primary transition-colors"
            >
              Farmers
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium text-text-main dark:text-white hover:text-primary transition-colors"
            >
              About
            </Link>

          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSearchModal(true)}
              className="p-2 hover:bg-border-light dark:hover:bg-surface-dark rounded-full transition-colors text-text-main dark:text-white"
            >
              <Search className="w-5 h-5" />
            </button>

            {isAuthenticated ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setShowUserDropdown(!showUserDropdown)}
                  className="flex items-center gap-2 hover:bg-border-light dark:hover:bg-surface-dark rounded-full transition-colors text-text-main dark:text-white"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <span className="hidden md:block text-sm font-medium">
                    {user?.name?.split(" ")[0]}
                  </span>
                  <ChevronDown className="hidden md:block w-4 h-4" />
                </button>

                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-surface-dark rounded-lg shadow-lg border border-border-light dark:border-border-dark py-2 z-50">
                    <div className="px-4 py-3 border-b border-border-light dark:border-border-dark">
                      <p className="text-sm font-semibold text-text-main dark:text-white">
                        {user?.name}
                      </p>
                      <p className="text-xs text-text-muted truncate">
                        {user?.email}
                      </p>
                    </div>
                    <Link
                      to={user?.role === "farmer" ? "/dashboard" : "/profile"}
                      onClick={() => setShowUserDropdown(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-background-light dark:hover:bg-background-dark transition-colors text-text-main dark:text-white"
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm font-medium">Settings</span>
                    </Link>
                    <Link
                      to="/profile?tab=orders"
                      onClick={() => setShowUserDropdown(false)}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-background-light dark:hover:bg-background-dark transition-colors text-text-main dark:text-white"
                    >
                      <Package className="w-4 h-4" />
                      <span className="text-sm font-medium">My Orders</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-background-light dark:hover:bg-background-dark transition-colors text-red-600 dark:text-red-400 border-t border-border-light dark:border-border-dark mt-1 pt-2"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm font-medium">Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="p-2 hover:bg-border-light dark:hover:bg-surface-dark rounded-full transition-colors text-text-main dark:text-white"
              >
                <User className="w-5 h-5" />
              </Link>
            )}

            <Link
              to="/cart"
              className="p-2 hover:bg-border-light dark:hover:bg-surface-dark rounded-full transition-colors group relative text-text-main dark:text-white"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-text-main">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Search Modal */}
      <SearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
      />
    </header>
  );
};

export default Header;
