import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between p-6 font-sans">
      
      {/* HEADER SECTION WITH INDEPENDENT THREE-PIECE PREMIUM LOGO */}
      <header className="text-center mt-16 space-y-4">
        {/* Custom Logo Container */}
        <div className="flex items-center justify-center space-x-1 select-none">
          
          {/* Fully Visible Beautiful Emerald N with Continuous Light Run */}
          <div className="relative w-24 h-24 filter drop-shadow-[0_12px_24px_rgba(16,185,129,0.3)] transition transform hover:scale-105 duration-300">
            <svg viewBox="0 0 120 120" className="w-full h-full" xmlns="http://w3.org">
              <defs>
                {/* Emerald Green Solid Gradient */}
                <linearGradient id="emeraldN" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="50%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                {/* Continuous Laser Glow Gradient */}
                <linearGradient id="laserGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* 3D Base Floor Shadow */}
              <ellipse cx="60" cy="110" rx="42" ry="4" fill="#000000" opacity="0.6" filter="blur(3px)" />
              
              {/* Single Continuous Path ensuring ALL edges & pillars are 100% visible and uncropped */}
              <path 
                id="perfectN"
                d="M 22,92 L 22,28 C 22,16 34,16 38,24 L 82,88 C 86,96 98,96 98,84 L 98,20" 
                fill="none" 
                stroke="url(#emeraldN)" 
                strokeWidth="14" 
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* CONTINUOUS LASER LIGHT RUN ANIMATION */}
              <path 
                d="M 22,92 L 22,28 C 22,16 34,16 38,24 L 82,88 C 86,96 98,96 98,84 L 98,20" 
                fill="none" 
                stroke="url(#laserGlow)" 
                strokeWidth="14" 
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="50 150"
                strokeDashoffset="0"
              >
                <animate 
                  attributeName="strokeDashoffset" 
                  values="0; -200" 
                  dur="2s" 
                  repeatCount="indefinite" 
                />
              </path>
            </svg>
          </div>   {/* Clean 'el' Text bridging the custom logo shapes */}
          <span className="text-7xl font-bold tracking-tight text-slate-100 transform -translate-y-1 font-sans">
            el
          </span>
          {/* Infinity Loop Symbol for 'oo' */}
          <span className="text-7xl font-extrabold bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 bg-clip-text text-transparent transform translate-y-1 inline-block animate-pulse">
            ∞
          </span>
        </div>
        
        {/* Brand Slogan */}
        <p className="text-sm uppercase tracking-widest text-slate-500 font-semibold max-w-md mx-auto">
          Your Endless Loop of Needs
        </p>
      </header>

      {/* MAIN CONTENT: PRODUCT GRID */}
      <main className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        {/* Product 1 */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl shadow-2xl hover:border-blue-500/50 hover:bg-slate-900 transition duration-300 flex flex-col justify-between">
          <div>
            <div className="h-44 w-full mb-4">
              <img src="/watch.jpg" alt="Smart Watch" className="w-full h-full object-cover rounded-xl" />
            </div>
            <h2 className="text-lg font-bold text-slate-100">Premium Smart Watch</h2>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-emerald-400 font-bold text-xl">500 BDT</span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition">Buy Now</button>
          </div>
        </div>

        {/* Product 2 */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl shadow-2xl hover:border-blue-500/50 hover:bg-slate-900 transition duration-300 flex flex-col justify-between">
          <div>
            <div className="h-44 w-full mb-4">
              <img src="/neckband.jpg" alt="Premium Neckband" className="w-full h-full object-cover rounded-xl" />
            </div>
            <h2 className="text-lg font-bold text-slate-100">Premium Neckband</h2>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-emerald-400 font-bold text-xl">250 BDT</span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition">Buy Now</button>
          </div>
        </div>

        {/* Product 3 */}
        <div className="bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl shadow-2xl hover:border-blue-500/50 hover:bg-slate-900 transition duration-300 flex flex-col justify-between">
          <div>
            <div className="h-44 w-full mb-4">
              <img src="/earbuds.jpg.jpg" alt="Wireless Earbuds" className="w-full h-full object-cover rounded-xl" />
            </div>
            <h2 className="text-lg font-bold text-slate-100">Wireless Earbuds</h2>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-emerald-400 font-bold text-xl">400 BDT</span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition">Buy Now</button>
          </div>
        </div>
      </main>

      {/* BUSINESS CLASS FOOTER SECTION */}
      <footer className="w-full max-w-5xl mx-auto border-t border-slate-900 pt-6 mt-12 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 space-y-4 md:space-y-0">
        {/* Left: Brand Copyright */}
        <div>
          <p>&copy; {new Date().getFullYear()} <span className="font-semibold text-slate-400">Neloo Inc.</span> All rights reserved.</p>
        </div>

        {/* Center: Essential Legal & Business Links */}
        <div className="flex items-center space-x-6">
          <a href="#" className="hover:text-slate-300 transition">Privacy Policy</a>
          <a href="#" className="hover:text-slate-300 transition">Terms of Service</a>
          <a href="#" className="hover:text-slate-300 transition">Contact Us</a>
        </div>

        {/* Right: Premium Language & Currency Selector */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 cursor-pointer hover:text-slate-300 transition bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
            <span>🌐</span>
            <select className="bg-transparent border-none outline-none text-slate-400 text-xs cursor-pointer font-medium appearance-none pr-1">
              <option value="en" className="bg-slate-950">English (US)</option>
              <option value="bn" className="bg-slate-950">বাংলা (BD)</option>
            </select>
          </div>
        </div>
      </footer>

    </div>
  );
}
