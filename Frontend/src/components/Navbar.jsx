import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Phone, 
  Search, 
  Menu, 
  X, 
  Heart, 
  Crown,
  ChevronRight,
  Package
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function Navbar({ 
  cartCount, 
  onOpenCart, 
  onOpenCustomizer, 
  onOpenTracking, 
  onSelectCategory, 
  activeCategory 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Luxury Announcement Bar */}
      <div className="bg-gradient-to-r from-[#0C1019] via-[#1E170A] to-[#0C1019] border-b border-[#E5A93C]/20 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 text-[#E5A93C]">
            <Crown className="w-3.5 h-3.5 animate-pulse text-[#F5C563]" />
            <span className="font-medium tracking-wide">
              Turn Your Memories into Timeless Gifts • Premium 3D Printing Studio
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-6 text-slate-300">
            <button 
              onClick={onOpenTracking}
              className="flex items-center space-x-1.5 text-xs text-[#F5C563] hover:underline cursor-pointer"
            >
              <Package className="w-3 h-3" />
              <span>Track Live Order</span>
            </button>
            <span className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>Fast 24-48h Dispatch</span>
            </span>
            <a 
              href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello%20Creative%20Printing%20Studio,%20I%20want%20to%20inquire%20about%20personalized%20gifts.`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1 hover:text-[#E5A93C] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#E5A93C]" />
              <span className="font-semibold text-[#E5A93C]">WhatsApp: +91 {CLIENT_CONTACT.phone1}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glassmorphic Sticky Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#07090E]/90 backdrop-blur-xl border-b border-[#E5A93C]/20 shadow-2xl shadow-black/80 py-3.5' 
          : 'bg-[#07090E]/60 backdrop-blur-md border-b border-white/5 py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo with Creative Printing Studio visual emblem */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="relative w-11 h-11 rounded-xl bg-gradient-to-br from-[#E5A93C] via-[#B47818] to-[#633F08] p-[1.5px] shadow-lg shadow-[#E5A93C]/20 group-hover:shadow-[#E5A93C]/40 transition-all duration-300">
              <div className="w-full h-full bg-[#090D15] rounded-[10px] flex items-center justify-center">
                <Crown className="w-6 h-6 text-[#F5C563] group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-luxury text-xl sm:text-2xl font-extrabold tracking-wider text-white">
                  Creative
                </span>
                <span className="font-luxury text-xl sm:text-2xl font-extrabold tracking-wider gold-gradient-text">
                  Studio
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-[#E5A93C]/80 font-medium -mt-1">
                Printing & Personalized Gifts
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <a href="#showcase" className="hover:text-[#E5A93C] transition-colors flex items-center space-x-1">
              <span>3D Showcase</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[#E5A93C]/20 text-[#E5A93C] border border-[#E5A93C]/30 font-semibold">
                3D Live
              </span>
            </a>
            <a href="#categories" className="hover:text-[#E5A93C] transition-colors">
              Categories
            </a>
            <button 
              onClick={() => onOpenCustomizer()}
              className="hover:text-[#E5A93C] transition-colors flex items-center space-x-1 cursor-pointer text-amber-300"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E5A93C]" />
              <span>Live Customizer</span>
            </button>
            <a href="#products" className="hover:text-[#E5A93C] transition-colors">
              All Products
            </a>
            <button
              onClick={onOpenTracking}
              className="hover:text-[#E5A93C] transition-colors flex items-center space-x-1 cursor-pointer"
            >
              <Package className="w-3.5 h-3.5 text-[#E5A93C]" />
              <span>Track Order</span>
            </button>
            <a href="#why-us" className="hover:text-[#E5A93C] transition-colors">
              Why Us
            </a>
          </nav>

          {/* Action Buttons: Customizer CTA, WhatsApp Direct, Cart */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* Live Customizer Action Button */}
            <button
              onClick={() => onOpenCustomizer()}
              className="hidden sm:inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-semibold text-xs tracking-wide shadow-md shadow-[#E5A93C]/20 hover:shadow-[#E5A93C]/40 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-black/30" />
              <span>Customize Photo</span>
            </button>

            {/* Direct WhatsApp Callout Pill */}
            <a
              href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello%20Creative%20Printing%20Studio!%20I%20want%20to%20order%20a%20customized%20gift.`}
              target="_blank"
              rel="noreferrer"
              className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-medium hover:bg-emerald-900/60 transition-colors"
              title="Fast WhatsApp Support"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Order on WhatsApp</span>
            </a>

            {/* Cart Trigger Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-[#111726] border border-white/10 hover:border-[#E5A93C]/50 hover:bg-[#151E30] transition-all cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-5 h-5 text-slate-200" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-gradient-to-r from-[#E5A93C] to-[#E11D48] text-white text-[10px] font-bold flex items-center justify-center shadow-lg shadow-amber-500/50 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#111726] border border-white/10 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0B0F17]/95 backdrop-blur-2xl px-6 py-6 space-y-4">
            <div className="space-y-3">
              <a 
                href="#showcase" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-[#E5A93C] text-base font-medium"
              >
                3D Interactive Showcase
              </a>
              <a 
                href="#categories" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-[#E5A93C] text-base font-medium"
              >
                Browse Categories
              </a>
              <button 
                onClick={() => { setMobileMenuOpen(false); onOpenCustomizer(); }}
                className="flex items-center space-x-2 text-[#E5A93C] text-base font-medium w-full text-left"
              >
                <Sparkles className="w-4 h-4" />
                <span>Open Live Customizer</span>
              </button>
              <a 
                href="#products" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-[#E5A93C] text-base font-medium"
              >
                All Products & Gifts
              </a>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenTracking(); }}
                className="flex items-center space-x-2 text-slate-200 hover:text-[#E5A93C] text-base font-medium w-full text-left"
              >
                <Package className="w-4 h-4 text-[#E5A93C]" />
                <span>Track Your Order</span>
              </button>
              <a 
                href="#why-us" 
                onClick={() => setMobileMenuOpen(false)}
                className="block text-slate-200 hover:text-[#E5A93C] text-base font-medium"
              >
                Why Choose Us
              </a>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col space-y-3">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenCustomizer(); }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-bold text-sm tracking-wide text-center"
              >
                Create Custom Design Now
              </button>
              <a
                href={`https://wa.me/91${CLIENT_CONTACT.phone1}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-semibold text-sm text-center flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 {CLIENT_CONTACT.phone1})</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
