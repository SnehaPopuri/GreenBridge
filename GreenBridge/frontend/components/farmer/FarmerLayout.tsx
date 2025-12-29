import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface FarmerLayoutProps {
  children: React.ReactNode;
}

const FarmerLayout: React.FC<FarmerLayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { path: '/dashboard/overview', icon: 'dashboard', label: 'Dashboard' },
    { path: '/dashboard/inventory', icon: 'potted_plant', label: 'Products & Inventory' },
    { path: '/dashboard/orders', icon: 'shopping_cart', label: 'Orders' },
    { path: '/dashboard/analytics', icon: 'bar_chart', label: 'Analytics' },
    { path: '/dashboard/profile', icon: 'person', label: 'Farm Profile' },
  ];

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-white">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark">
        <div className="flex items-center justify-between p-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-text-main">
              <span className="material-symbols-outlined text-lg">eco</span>
            </div>
            <div>
              <h1 className="text-base font-bold leading-none">GreenBridge</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Farmer Portal</p>
            </div>
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        flex flex-col w-72 h-full bg-surface-light dark:bg-surface-dark border-r border-border-light dark:border-border-dark
        transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 pt-20 lg:pt-6">
          <Link to="/" className="hidden lg:flex items-center gap-3 mb-8">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-text-main">
              <span className="material-symbols-outlined">eco</span>
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">GreenBridge</h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">Farmer Portal</p>
            </div>
          </Link>
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-primary/10 text-primary-dark dark:text-primary'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-symbols-outlined">{link.icon}</span>
                <span className="text-sm">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-6 border-t border-border-light dark:border-border-dark">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-full h-10 w-10 border-2 border-primary bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <p className="text-sm font-semibold">{user?.name || 'Farmer'}</p>
              <p className="text-xs text-slate-500">Pro Seller</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg h-10 px-4 border border-border-light dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-bold transition-colors"
          >
            <span className="material-symbols-outlined text-sm">logout</span> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto pt-16 lg:pt-0">
        {children}
      </main>
    </div>
  );
};

export default FarmerLayout;
