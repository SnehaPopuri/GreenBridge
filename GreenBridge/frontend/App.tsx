import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { FavoritesProvider } from './contexts/FavoritesContext';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Farmers from './pages/Farmers';
import FarmerDetails from './pages/FarmerDetails';
import About from './pages/About';
import Checkout from './pages/Checkout';
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Farmer Dashboard Pages
import FarmerOverview from './pages/farmer/FarmerOverview';
import FarmerInventory from './pages/farmer/FarmerInventory';
import AddEditProduct from './pages/farmer/AddEditProduct';
import FarmerOrders from './pages/farmer/FarmerOrders';
import FarmerAnalytics from './pages/farmer/FarmerAnalytics';
import FarmerProfile from './pages/farmer/FarmerProfile';

// Layout Component
const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  if (isAuthPage || isDashboard) {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <Router>
            <Toaster 
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#13ec5b',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 4000,
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/farmers" element={<Farmers />} />
              <Route path="/farmer/:id" element={<FarmerDetails />} />
              <Route path="/about" element={<About />} />
              
              {/* Protected Customer Routes */}
              <Route 
                path="/cart" 
                element={
                  <ProtectedRoute requireCustomer>
                    <Cart />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/checkout" 
                element={
                  <ProtectedRoute requireCustomer>
                    <Checkout />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile" 
                element={
                  <ProtectedRoute requireCustomer>
                    <Profile />
                  </ProtectedRoute>
                } 
              />

              {/* Protected Farmer Dashboard Routes */}
              <Route path="/dashboard" element={<Navigate to="/dashboard/overview" replace />} />
              <Route 
                path="/dashboard/overview" 
                element={
                  <ProtectedRoute requireFarmer>
                    <FarmerOverview />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/inventory" 
                element={
                  <ProtectedRoute requireFarmer>
                    <FarmerInventory />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/inventory/add" 
                element={
                  <ProtectedRoute requireFarmer>
                    <AddEditProduct />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/inventory/edit/:id" 
                element={
                  <ProtectedRoute requireFarmer>
                    <AddEditProduct />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/orders" 
                element={
                  <ProtectedRoute requireFarmer>
                    <FarmerOrders />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/analytics" 
                element={
                  <ProtectedRoute requireFarmer>
                    <FarmerAnalytics />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/profile" 
                element={
                  <ProtectedRoute requireFarmer>
                    <FarmerProfile />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </Layout>
        </Router>
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;