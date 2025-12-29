import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-background-light dark:bg-background-dark border-t border-border-light dark:border-border-dark pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary text-2xl">eco</span>
              <span className="text-lg font-bold text-text-main dark:text-white">GreenBridge</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Bridging the gap between local farmers and your kitchen table. Fresh, sustainable, and community-driven.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-text-main dark:text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><Link to="/shop" className="hover:text-primary transition-colors">Vegetables</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-colors">Fruits</Link></li>
              <li><Link to="/shop" className="hover:text-primary transition-colors">Dairy & Eggs</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-text-main dark:text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><Link to="/" className="hover:text-primary transition-colors">Farmer Portal</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-text-main dark:text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Delivery Info</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border-light dark:border-border-dark flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">© 2025 GreenBridge Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
