import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [role, setRole] = useState<'customer' | 'farmer'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      // Redirect based on role
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.role === 'farmer') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Quick fill for demo
  const fillDemoCredentials = () => {
    if (role === 'farmer') {
      setEmail('farmer@greenbridge.com');
      setPassword('password123');
    } else {
      setEmail('customer@greenbridge.com');
      setPassword('password123');
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display">
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-light dark:border-border-dark bg-surface-light/90 dark:bg-background-dark/90 backdrop-blur-md px-6 py-3 lg:px-10">
        <Link to="/" className="flex items-center gap-1 text-text-main dark:text-white">
          <div className="size-8 text-primary" style={{ marginTop: -5 }}>
            <span className="material-symbols-outlined text-3xl">eco</span>
          </div>
          <h2 className="text-xl font-bold leading-tight">GreenBridge</h2>
        </Link>
      </header>

      <div className="flex flex-1 items-center justify-center p-4 lg:p-8">
        <div className="flex w-full max-w-[1100px] overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark shadow-2xl ring-1 ring-black/5 dark:ring-white/10 lg:min-h-[600px]">
          <div className="hidden w-1/2 lg:block relative">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800")' }}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-background-dark/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-10 text-white">
              <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/20 backdrop-blur-sm px-3 py-1 text-sm font-medium text-primary border border-primary/30">
                <span className="material-symbols-outlined text-sm mr-1">verified</span> Trusted by 10,000+ Farmers
              </div>
              <h2 className="text-3xl font-bold leading-tight mb-2">Cultivating Connections</h2>
              <p className="text-gray-200 text-lg leading-relaxed">Join the most transparent marketplace for fresh produce.</p>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col relative">
            <div className="w-full border-b border-border-light dark:border-border-dark">
              <div className="flex">
                <button onClick={() => setRole('customer')} className={`flex flex-1 flex-col items-center justify-center border-b-[3px] py-4 transition-colors group ${role === 'customer' ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-gray-50 dark:hover:bg-background-dark'}`}>
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined ${role === 'customer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-primary'}`}>shopping_basket</span>
                    <p className={`text-sm font-bold ${role === 'customer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-text-main'}`}>I'm a Customer</p>
                  </div>
                </button>
                <button onClick={() => setRole('farmer')} className={`flex flex-1 flex-col items-center justify-center border-b-[3px] py-4 transition-colors group ${role === 'farmer' ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-gray-50 dark:hover:bg-background-dark'}`}>
                  <div className="flex items-center gap-2">
                    <span className={`material-symbols-outlined ${role === 'farmer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-primary'}`}>agriculture</span>
                    <p className={`text-sm font-bold ${role === 'farmer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-text-main'}`}>I'm a Farmer</p>
                  </div>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 sm:p-12">
              <div className="max-w-[400px] mx-auto">
                <div className="mb-6 text-center">
                  <h2 className="text-text-main dark:text-white text-[28px] font-bold leading-tight mb-2">Welcome Back</h2>
                  <p className="text-text-muted dark:text-gray-400">Sign in to access your account</p>
                </div>

                {error && (
                  <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-800 rounded-lg text-red-700 dark:text-red-300 text-sm">
                    {error}
                  </div>
                )}

                <form className="flex flex-col gap-4" onSubmit={handleLogin}>
                  <label className="flex flex-col">
                    <p className="text-text-main dark:text-white text-sm font-medium pb-2">Email</p>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" required className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                  </label>

                  <label className="flex flex-col">
                    <p className="text-text-main dark:text-white text-sm font-medium pb-2">Password</p>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" required className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                  </label>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary mr-2" />
                      <span className="text-sm text-text-muted">Remember me</span>
                    </label>
                    <button type="button" className="text-sm font-medium text-primary hover:text-green-600">Forgot Password?</button>
                  </div>

                  <button type="submit" disabled={loading} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-text-main text-base font-bold transition-all hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed">
                    {loading ? 'Signing in...' : 'Sign In'}
                  </button>

                  <button type="button" onClick={fillDemoCredentials} className="text-xs text-center text-text-muted hover:text-primary">
                    Fill demo credentials
                  </button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-text-muted text-sm">Don't have an account? <Link to="/signup" className="text-primary font-semibold hover:underline">Sign up</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
