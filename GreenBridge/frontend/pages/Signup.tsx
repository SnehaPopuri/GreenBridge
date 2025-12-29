import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Signup = () => {
  const [role, setRole] = useState<'customer' | 'farmer'>('customer');
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === 'farmer') {
      navigate('/dashboard');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display">
       {/* Top Navigation for Auth */}
       <header className="sticky top-0 z-50 flex items-center justify-between border-b border-border-light dark:border-border-dark bg-surface-light/90 dark:bg-background-dark/90 backdrop-blur-md px-6 py-3 lg:px-10">
         <Link to="/" className="flex items-center gap-4 text-text-main dark:text-white">
            <div className="size-8 text-primary">
               <span className="material-symbols-outlined text-3xl">eco</span>
            </div>
            <h2 className="text-xl font-bold leading-tight">GreenBridge</h2>
         </Link>
         <div className="flex items-center gap-4">
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-lg h-9 px-4 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold transition-colors">
               Contact Support
            </button>
         </div>
       </header>

       <div className="flex flex-1 items-center justify-center p-4 lg:p-8">
         <div className="flex w-full max-w-[1100px] overflow-hidden rounded-2xl bg-surface-light dark:bg-surface-dark shadow-2xl ring-1 ring-black/5 dark:ring-white/10 lg:min-h-[600px]">
            {/* Left Image - Different image for signup */}
            <div className="hidden w-1/2 lg:block relative">
               <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAz62I1-x7Bv3F8uX24x0-i_X8K8R0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K8r0K")'}}></div>
               <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB2yGf3qG4x7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y7W7Y")'}}></div>
                {/* Fallback image if the above fail or are placeholders */}
               <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD3k_6y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5y5P_5")'}}></div>
                <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAy-wysAGdmgGbLgEwcmvQeibbVDp4z2d982tla0looti0HYZ248OnBDQPmAM403NqIXB_X1WfgoRQSFhc4a4q848PobdYpRjxRqkCDDozo95HjDtvX34F8eL2AtCKFK928rNe9ZwqD_LZsv-iFPlbIGiyCsWTj44oncat4qz3ajBRYZ1RKdyPOTPPFFDnlPWF-JEV_wpRUtWdmpgxyOzwE_cbmQMHztY7sLQEv0s1E2SoYyL5NmPkq7KMCK_FwfyZUGQRgu2frzzs")'}}></div>
               <div className="absolute inset-0 bg-gradient-to-t from-background-dark/90 via-background-dark/40 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-10 text-white">
                  <h2 className="text-3xl font-bold leading-tight mb-2">Join the Revolution</h2>
                  <p className="text-gray-200 text-lg leading-relaxed">Start your journey with fresh, local, and sustainable produce today.</p>
               </div>
            </div>

            {/* Right Form */}
            <div className="w-full lg:w-1/2 flex flex-col relative">
               {/* Role Toggle */}
               <div className="w-full border-b border-border-light dark:border-border-dark">
                  <div className="flex">
                     <button 
                        onClick={() => setRole('customer')}
                        className={`flex flex-1 flex-col items-center justify-center border-b-[3px] py-4 transition-colors group ${role === 'customer' ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-gray-50 dark:hover:bg-background-dark'}`}
                     >
                        <div className="flex items-center gap-2">
                           <span className={`material-symbols-outlined ${role === 'customer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-primary'}`}>person</span>
                           <p className={`text-sm font-bold ${role === 'customer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-text-main'}`}>Join as Customer</p>
                        </div>
                     </button>
                     <button 
                        onClick={() => setRole('farmer')}
                        className={`flex flex-1 flex-col items-center justify-center border-b-[3px] py-4 transition-colors group ${role === 'farmer' ? 'border-primary bg-primary/5' : 'border-transparent hover:bg-gray-50 dark:hover:bg-background-dark'}`}
                     >
                        <div className="flex items-center gap-2">
                           <span className={`material-symbols-outlined ${role === 'farmer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-primary'}`}>agriculture</span>
                           <p className={`text-sm font-bold ${role === 'farmer' ? 'text-text-main dark:text-white' : 'text-text-muted group-hover:text-text-main'}`}>Join as Farmer</p>
                        </div>
                     </button>
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto p-8 sm:p-12">
                  <div className="max-w-[400px] mx-auto">
                     <div className="mb-6 text-center">
                        <h2 className="text-text-main dark:text-white text-[28px] font-bold leading-tight mb-2">Create Account</h2>
                        <p className="text-text-muted dark:text-gray-400">Enter your details to get started.</p>
                     </div>

                     <form className="flex flex-col gap-4" onSubmit={handleSignup}>
                        <div className="grid grid-cols-2 gap-4">
                           <label className="flex flex-col">
                              <p className="text-text-main dark:text-white text-sm font-medium pb-2">First Name</p>
                              <input type="text" placeholder="Jane" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                           </label>
                           <label className="flex flex-col">
                              <p className="text-text-main dark:text-white text-sm font-medium pb-2">Last Name</p>
                              <input type="text" placeholder="Doe" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                           </label>
                        </div>

                        {role === 'farmer' && (
                           <label className="flex flex-col">
                              <p className="text-text-main dark:text-white text-sm font-medium pb-2">Farm Name</p>
                              <input type="text" placeholder="Green Valley Acres" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                           </label>
                        )}

                        <label className="flex flex-col">
                           <p className="text-text-main dark:text-white text-sm font-medium pb-2">Email Address</p>
                           <input type="email" placeholder="name@example.com" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                        </label>
                        
                        <label className="flex flex-col">
                           <p className="text-text-main dark:text-white text-sm font-medium pb-2">Password</p>
                           <input type="password" placeholder="Create a password" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                        </label>

                         <label className="flex flex-col">
                           <p className="text-text-main dark:text-white text-sm font-medium pb-2">Confirm Password</p>
                           <input type="password" placeholder="Confirm your password" className="w-full rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-[#14231b] h-12 px-4 text-base focus:ring-primary focus:border-primary" />
                        </label>

                        <button className="mt-2 w-full rounded-lg h-12 bg-primary hover:bg-green-400 text-text-main font-bold text-base shadow-lg transition-transform hover:-translate-y-0.5">
                           Create Account
                        </button>
                     </form>
                     
                     <div className="mt-8 text-center">
                        <p className="text-text-main dark:text-gray-300 text-sm">
                           Already have an account? <Link to="/login" className="font-bold text-primary hover:underline ml-1">Log In</Link>
                        </p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
       </div>
       
       <div className="py-6 text-center">
         <p className="text-xs text-text-muted">© 2023 GreenBridge Inc. All rights reserved.</p>
       </div>
    </div>
  );
};

export default Signup;