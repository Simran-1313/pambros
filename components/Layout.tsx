
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
// Added ShieldCheck to the imports
import { ShoppingBag, Menu, X, Star, PawPrint, Instagram, Facebook, Twitter, ChevronRight, Send, ShieldCheck } from 'lucide-react';
import { COLORS } from '../constants';
import { useCart } from '../context/CartContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 text-slate-800">
          <Menu size={24} />
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-[#ef811a] p-1.5 rounded-lg text-white transform group-hover:rotate-12 transition-transform">
            <PawPrint size={22} fill="currentColor" />
          </div>
          <span className="text-2xl font-extrabold tracking-tight text-slate-900">Pambros</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-700">
          <Link to="/" className={`hover:text-[#ef811a] transition-colors ${location.pathname === '/' ? 'text-[#ef811a]' : ''}`}>Home</Link>
          <Link to="/products" className={`hover:text-[#ef811a] transition-colors ${location.pathname.startsWith('/products') ? 'text-[#ef811a]' : ''}`}>Shop All</Link>
          <Link to="/bundles" className={`hover:text-[#ef811a] transition-colors ${location.pathname === '/bundles' ? 'text-[#ef811a]' : ''}`}>Bundles</Link>
          <Link to="/blog" className={`hover:text-[#ef811a] transition-colors ${location.pathname === '/blog' ? 'text-[#ef811a]' : ''}`}>Blog</Link>
          <Link to="/science" className={`hover:text-[#ef811a] transition-colors ${location.pathname === '/science' ? 'text-[#ef811a]' : ''}`}>The Science</Link>
          <Link to="/about" className={`hover:text-[#ef811a] transition-colors ${location.pathname === '/about' ? 'text-[#ef811a]' : ''}`}>About Us</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link to="/subscription" className="hidden sm:block text-xs font-bold uppercase tracking-widest text-[#ef811a] bg-[#ef811a]/10 px-3 py-1.5 rounded-full hover:bg-[#ef811a]/20 transition-all">
            Subscribe & Save
          </Link>
          <button 
            onClick={toggleCart}
            className="relative p-2 text-slate-800 hover:text-[#ef811a] transition-colors"
          >
            <ShoppingBag size={24} />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-[#ef811a] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
          <div className="absolute top-0 left-0 bottom-0 w-[80%] max-w-[300px] bg-white p-6 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between mb-10">
              <span className="text-xl font-bold">Menu</span>
              <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
            </div>
            <div className="flex flex-col gap-6 text-lg font-semibold">
              <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/products" onClick={() => setIsMenuOpen(false)}>Shop Supplements</Link>
              <Link to="/bundles" onClick={() => setIsMenuOpen(false)}>Wellness Bundles</Link>
              <Link to="/blog" onClick={() => setIsMenuOpen(false)}>Wellness Blog</Link>
              <Link to="/reviews" onClick={() => setIsMenuOpen(false)}>Customer Reviews</Link>
              <Link to="/science" onClick={() => setIsMenuOpen(false)}>The Science</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Support</Link>
              <Link to="/subscription" className="text-[#ef811a]" onClick={() => setIsMenuOpen(false)}>How Subscriptions Work</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      {/* Newsletter Bar */}
      <div className="container mx-auto px-4 md:px-8 mb-20">
         <div className="bg-[#ef811a] rounded-[48px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-white/5 pointer-events-none"></div>
            <div className="flex-1 space-y-4 text-center lg:text-left">
               <h3 className="text-3xl md:text-5xl font-black leading-tight">Join the Inner Pack.</h3>
               <p className="text-lg font-medium opacity-90 max-w-xl">Subscribe to get 15% off your first order plus expert pet wellness tips delivered weekly.</p>
            </div>
            <form className="w-full lg:w-auto flex-shrink-0 flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="bg-white/10 border border-white/20 px-8 py-5 rounded-full text-white placeholder:text-white/60 focus:ring-2 focus:ring-white outline-none min-w-[300px] text-lg font-medium backdrop-blur-sm" 
               />
               <button className="bg-white text-[#ef811a] px-10 py-5 rounded-full font-black text-xl hover:scale-105 transition-all flex items-center justify-center gap-3">
                  Join Now
                  <Send size={20} />
               </button>
            </form>
         </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-[#ef811a] p-1.5 rounded-lg text-white">
              <PawPrint size={22} fill="currentColor" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-white">Pambros</span>
          </div>
          <p className="text-sm leading-relaxed">
            Premium, vet-backed pet wellness for a happier, healthier life. We believe your best friend deserves nothing less than human-grade care.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#ef811a] transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-[#ef811a] transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-[#ef811a] transition-colors"><Twitter size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Shop</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/products" className="hover:text-white transition-colors">All Supplements</Link></li>
            <li><Link to="/bundles" className="hover:text-white transition-colors">Best Sellers</Link></li>
            <li><Link to="/collections/Mobility" className="hover:text-white transition-colors">Mobility Care</Link></li>
            <li><Link to="/collections/Digestion" className="hover:text-white transition-colors">Digestion Support</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/reviews" className="hover:text-white transition-colors">Community Reviews</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Wellness Journal</Link></li>
            <li><Link to="/subscription" className="hover:text-white transition-colors">Subscription Benefits</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Our Mission</h4>
          <p className="text-sm text-slate-400 italic leading-relaxed">
            "We aren't just selling chews. We are selling extra years of playtime, extra walks in the park, and extra moments of pure joy."
          </p>
          <div className="mt-6 flex items-center gap-2">
            <ShieldCheck className="text-[#71c3bd]" size={20} />
            <span className="text-xs font-black uppercase tracking-widest text-white">NASC Certified Quality</span>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-xs uppercase tracking-widest font-semibold">
        <p>&copy; 2024 Pambros Pet Wellness. All rights reserved.</p>
        <div className="flex gap-8">
          <Link to="/policies" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/policies" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link to="/policies" className="hover:text-white transition-colors">Shipping & Returns</Link>
        </div>
      </div>
    </footer>
  );
};
