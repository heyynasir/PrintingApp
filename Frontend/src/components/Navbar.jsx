import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Phone, 
  Menu, 
  X, 
  Crown,
  Package,
  Shirt,
  Printer
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function Navbar({ 
  cartCount, 
  onOpenCart, 
  onOpenCustomizer, 
  onOpenPrintStudio,
  onOpenTracking, 
  onSelectCategory 
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Clean Minimalist Announcement Strip */}
      <div className="bg-[#0A0D14] border-b border-white/5 text-[11px] py-1.5 px-4 text-slate-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 text-[#E5A93C]">
            <Crown className="w-3.5 h-3.5 text-[#F5C563]" />
            <span className="font-medium tracking-wide">
              Creative Printing Studio • Turn Your Memories into Timeless Gifts
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6 text-slate-400">
            <button 
              onClick={onOpenTracking}
              className="hover:text-[#F5C563] transition-colors flex items-center space-x-1 cursor-pointer"
            >
              <Package className="w-3 h-3 text-[#E5A93C]" />
              <span>Track Live Order</span>
            </button>
            <span>•</span>
            <span className="text-emerald-400">Fast 24-48h Dispatch</span>
            <span>•</span>
            <a 
              href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello%20Creative%20Printing%20Studio!`}
              target="_blank"
              rel="noreferrer"
              className="text-[#F5C563] hover:underline font-mono"
            >
              WhatsApp: +91 {CLIENT_CONTACT.phone1}
            </a>
          </div>
        </div>
      </div>

      {/* Main Clean Luxury Sticky Header */}
      <header className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#07090E]/95 backdrop-blur-xl border-b border-[#E5A93C]/20 shadow-xl py-3' 
          : 'bg-[#07090E]/80 backdrop-blur-md border-b border-white/5 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Clean Logo */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E5A93C] to-[#B47818] p-[1.5px] shadow-lg shadow-[#E5A93C]/20 flex items-center justify-center">
              <div className="w-full h-full bg-[#080B11] rounded-[10px] flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#F5C563]" />
              </div>
            </div>
            <div>
              <div className="font-luxury text-lg sm:text-xl font-bold tracking-wider text-white">
                Creative <span className="gold-gradient-text">Studio</span>
              </div>
              <p className="text-[9px] uppercase tracking-widest text-[#E5A93C]/80 font-medium -mt-1">
                Printing & Custom Gifts
              </p>
            </div>
          </a>

          {/* Clean Desktop Navigation (No Clutter, Generous Spacing) */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs font-semibold uppercase tracking-wider text-slate-300">
            {/* NEW: Sublimation Print Studio (A4 Sheet Layout) */}
            <button 
              onClick={onOpenPrintStudio}
              className="hover:text-[#F5C563] transition-all flex items-center space-x-1.5 cursor-pointer text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-xl border border-amber-500/30 hover:bg-amber-500/20 shadow-sm"
              title="A4 Sublimation Sheet Print Designer - No Photoshop Required"
            >
              <Printer className="w-3.5 h-3.5 text-[#F5C563]" />
              <span>Print Studio</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                A4
              </span>
            </button>

            <button 
              onClick={() => onOpenCustomizer('tshirt')}
              className="hover:text-[#F5C563] transition-colors flex items-center space-x-1.5 cursor-pointer text-[#F5C563]"
            >
              <Shirt className="w-3.5 h-3.5" />
              <span>T-Shirt Studio</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-[#E5A93C]/20 text-[#F5C563] border border-[#E5A93C]/40">
                Front & Back
              </span>
            </button>

            <a href="#products" className="hover:text-[#E5A93C] transition-colors">
              Collections
            </a>

            <a href="#categories" className="hover:text-[#E5A93C] transition-colors">
              Categories
            </a>

            <button
              onClick={onOpenTracking}
              className="hover:text-[#E5A93C] transition-colors flex items-center space-x-1 cursor-pointer"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Track Order</span>
            </button>

            <a href="#why-us" className="hover:text-[#E5A93C] transition-colors">
              Why Us
            </a>
          </nav>

          {/* Action Buttons: WhatsApp, Customizer CTA & Cart */}
          <div className="flex items-center space-x-3">
            
            {/* Direct WhatsApp Callout */}
            <a
              href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello%20Creative%20Printing%20Studio!%20I%20want%20to%20customize%20a%20gift.`}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-medium hover:bg-emerald-900/60 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            {/* Main Primary CTA: Start Customizing */}
            <button
              onClick={() => onOpenCustomizer('tshirt')}
              className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-extrabold text-xs uppercase tracking-wider shadow-md shadow-[#E5A93C]/25 hover:brightness-110 active:scale-95 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 fill-black/30" />
              <span>Customize Now</span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-[#E5A93C]/50 text-slate-200 hover:text-white transition-all cursor-pointer"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#E5A93C] text-black text-[9px] font-extrabold flex items-center justify-center shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Clean Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#07090E]/95 backdrop-blur-2xl px-6 py-5 space-y-3">
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenPrintStudio(); }}
              className="flex items-center space-x-2 text-amber-300 text-sm font-bold w-full text-left py-1.5 px-2 rounded-lg bg-amber-500/10 border border-amber-500/30"
            >
              <Printer className="w-4 h-4 text-[#F5C563]" />
              <span>🖨️ Print Studio (A4 Sublimation Sheet)</span>
            </button>
            <button 
              onClick={() => { setMobileMenuOpen(false); onOpenCustomizer('tshirt'); }}
              className="flex items-center space-x-2 text-[#F5C563] text-sm font-bold w-full text-left py-1"
            >
              <Shirt className="w-4 h-4" />
              <span>T-Shirt Studio (Front & Back)</span>
            </button>
            <a 
              href="#products" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-200 hover:text-[#E5A93C] text-sm font-medium py-1"
            >
              All Personalized Gifts
            </a>
            <a 
              href="#categories" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-slate-200 hover:text-[#E5A93C] text-sm font-medium py-1"
            >
              Explore Categories
            </a>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenTracking(); }}
              className="flex items-center space-x-2 text-slate-200 hover:text-[#E5A93C] text-sm font-medium w-full text-left py-1"
            >
              <Package className="w-4 h-4 text-[#E5A93C]" />
              <span>Track Your Order</span>
            </button>
            <div className="pt-3 border-t border-white/10 flex flex-col space-y-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenCustomizer('tshirt'); }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-bold text-xs uppercase tracking-wider text-center"
              >
                Launch Live Customizer
              </button>
              <a
                href={`https://wa.me/91${CLIENT_CONTACT.phone1}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-semibold text-xs text-center flex items-center justify-center space-x-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp (+91 {CLIENT_CONTACT.phone1})</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
