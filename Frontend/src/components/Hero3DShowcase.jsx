import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Shirt, 
  Coffee, 
  Layers, 
  Phone,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Zap,
  Printer,
  Flame,
  Award
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export const SHOWCASE_PRODUCTS = [
  {
    id: 'tshirt',
    templateId: 'tshirt',
    title: 'Custom Bio-Washed Apparel & IPL Jerseys',
    category: 'DTF Printing & 100% Combed Cotton',
    subtitle: 'Round Neck, Collar Polo & IPL Athletic Jerseys',
    desc: 'Ultra-soft 220 GSM bio-washed combed cotton with Direct-to-Film (DTF) vibrancy that never cracks or peels after 50+ washes.',
    price: '₹499',
    badge: 'DTF Print & Bio-Washed 🔥',
    image: '/mockups/mockup-jersey.jpg',
    altImage: '/mockups/mockup-roundneck.jpg',
    tag: 'Apparel & Jerseys',
    accentColor: '#E5A93C',
    icon: '👕'
  },
  {
    id: 'couple-mugs',
    templateId: 'mug',
    title: 'Custom Couple Ceramic Photo Mugs',
    category: 'HD Ceramic Sublimation',
    subtitle: 'Preserve Your Warmest Moments Every Morning',
    desc: 'High-gloss AAA grade ceramic with permanent 2400 DPI sublimation printing. 100% microwave and dishwasher safe.',
    price: '₹299',
    badge: 'Couple Favorite ❤️',
    image: '/products/couple-mugs.jpg',
    tag: 'Ceramic Sublimation',
    accentColor: '#F43F5E',
    icon: '☕'
  },
  {
    id: 'magic-mug',
    templateId: 'mug',
    title: 'Magic Heat-Sensitive Thermal Reveal Mug',
    category: 'Color-Shifting Sublimation',
    subtitle: 'Pours Hot Coffee to Magically Reveal Hidden Photos',
    desc: 'Sleek matte black when cool — turns pure white and magically reveals your couple memories the moment hot drink is poured!',
    price: '₹399',
    badge: 'Magic Reveal ✨',
    image: '/products/magic-mug.jpg',
    tag: 'Magic Thermal',
    accentColor: '#38BDF8',
    icon: '🪄'
  },
  {
    id: 'sipper-bottles',
    templateId: 'bottle',
    title: 'Custom Stainless Steel Sport Sipper Bottles',
    category: 'Metal Sublimation & Laser Print',
    subtitle: 'Durable Aluminum & Steel with Personal Portraits',
    desc: 'Food-grade stainless steel with leak-proof sport cap and high-gloss sublimation wrap. Perfect for gym, school, and travel.',
    price: '₹449',
    badge: 'Sports & Kids 💧',
    image: '/products/sipper-bottles.jpg',
    tag: 'Active Hydration',
    accentColor: '#10B981',
    icon: '💧'
  },
  {
    id: 'rock-slate',
    templateId: 'stone',
    title: 'Natural Mountain Rock Slate Photo Plaque',
    category: 'Metamorphic Rock Sublimation',
    subtitle: 'Authentic Chiseled Rock with Desktop Display Stands',
    desc: 'Real sedimentary mountain slate with natural handcrafted chiseled edges and ultra-gloss sublimated photo preservation.',
    price: '₹649',
    badge: 'Rustic Luxury 🗿',
    image: '/products/rock-slate.jpg',
    tag: 'Stone Plaque',
    accentColor: '#F59E0B',
    icon: '🗿'
  },
  {
    id: 'mousepad',
    templateId: 'mousepad',
    title: 'Custom HD Photo Desk & Gaming Mousepad',
    category: 'Micro-Woven Textile Sublimation',
    subtitle: 'High-Density Thermal Print with Non-Slip Rubber',
    desc: 'Silky micro-textured cloth optimized for precision laser & optical mouse tracking, paired with anti-slip natural rubber base.',
    price: '₹249',
    badge: 'Desk & Office 💻',
    image: '/products/mousepad.jpg',
    tag: 'Office & Gaming',
    accentColor: '#A855F7',
    icon: '💻'
  },
  {
    id: 'keychain',
    templateId: 'keychain',
    title: 'Personalized Photo Acrylic Keychains',
    category: 'Double-Sided Gloss Sublimation',
    subtitle: 'Carry Your Loved Ones Everywhere You Go',
    desc: 'Crystal-clear shatterproof acrylic with high-definition double-sided photo encapsulation and rust-resistant chrome ring.',
    price: '₹149',
    badge: 'Pocket Keepsake 🔑',
    image: '/products/keychains.jpg',
    tag: 'Personalized Gift',
    accentColor: '#EC4899',
    icon: '🔑'
  }
];

export default function Hero3DShowcase({ onOpenCustomizer }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle through products every 2.8 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % SHOWCASE_PRODUCTS.length);
    }, 2800);

    return () => clearInterval(timer);
  }, [isPaused, currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SHOWCASE_PRODUCTS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SHOWCASE_PRODUCTS.length) % SHOWCASE_PRODUCTS.length);
  };

  const handleSelectProduct = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const currentProduct = SHOWCASE_PRODUCTS[currentIndex];

  // Animation variants for smooth horizontal entry/exit
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.94,
      filter: 'blur(4px)'
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 0.45,
        ease: [0.25, 1, 0.5, 1]
      }
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.94,
      filter: 'blur(4px)',
      transition: {
        duration: 0.35,
        ease: [0.25, 1, 0.5, 1]
      }
    })
  };

  return (
    <section id="showcase" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Dynamic Ambient Background Glow based on current active product */}
      <motion.div 
        key={`glow-${currentProduct.id}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.18 }}
        transition={{ duration: 0.8 }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full blur-[160px] pointer-events-none -z-10"
        style={{ backgroundColor: currentProduct.accentColor }}
      />
      <div className="absolute -bottom-10 right-10 w-[450px] h-[450px] bg-amber-600/5 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* ========================================================= */}
        {/* LEFT COLUMN: BRAND STORY & HIGH-END VALUE PROPOSITION     */}
        {/* ========================================================= */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          
          {/* Sublimation & DTF Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#F5C563] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sublimation & DTF Printing Studio • Luxury Gifting</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Turn Your Memories into{' '}
            <span className="font-luxury gold-gradient-text block mt-1">
              Timeless Gifts.
            </span>
          </h1>

          {/* Subheading Quote */}
          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
            <span className="text-[#F5C563] font-editorial italic text-lg block mb-1">
              "Because Every Gift Tells a Story"
            </span>
            From <strong>HD Sublimation Mugs & Rock Stone Plaques</strong> to <strong>Bio-Washed DTF T-Shirts & IPL Jerseys</strong> — experience real-time mockups and customize your memories before printing.
          </p>

          {/* Sublimation vs DTF Print Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg mx-auto lg:mx-0 pt-1">
            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-left flex items-start space-x-3">
              <Printer className="w-4 h-4 text-[#E5A93C] flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Ultra-HD Sublimation</span>
                <span className="text-[11px] text-slate-400 block leading-snug">
                  Mugs, Magic Cups, Bottles, Rock Slates, Mousepads & Keychains
                </span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-left flex items-start space-x-3">
              <Shirt className="w-4 h-4 text-[#F5C563] flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">DTF Direct-to-Film</span>
                <span className="text-[11px] text-slate-400 block leading-snug">
                  Round Neck, Polo & IPL Jerseys with zero crack after 50+ washes
                </span>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
            <button
              onClick={() => onOpenCustomizer(currentProduct.templateId)}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#E5A93C] via-[#F5C563] to-[#D48817] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-[#E5A93C]/25 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-black/20" />
              <span>Customize {currentProduct.tag} in Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#products"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors flex items-center justify-center"
            >
              Explore All Collections
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-slate-400">
            <span className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Fast 24-48h Dispatch</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E5A93C]" />
              <span>100% Replacement Guarantee</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-400" />
              <span>Support: +91 {CLIENT_CONTACT.phone1}</span>
            </span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: LUXURY AUTO-CYCLING PRODUCT SHOWCASE        */}
        {/* ========================================================= */}
        <div 
          className="lg:col-span-6 relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Main Card Frame */}
          <div className="relative rounded-3xl p-5 sm:p-7 bg-[#0C101A]/95 border border-[#E5A93C]/35 shadow-2xl overflow-hidden backdrop-blur-xl">
            
            {/* Top Bar: Live Studio Indicator & Manual Arrows */}
            <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-bold text-white tracking-wider uppercase">
                  Studio Showcase ({currentIndex + 1}/{SHOWCASE_PRODUCTS.length})
                </span>
                <span className="text-[10px] text-slate-400 hidden sm:inline">
                  • {isPaused ? 'Paused on Hover' : 'Auto 2.8s'}
                </span>
              </div>

              {/* Prev / Next Chevrons */}
              <div className="flex items-center space-x-1 bg-black/60 p-1 rounded-xl border border-white/10">
                <button
                  onClick={handlePrev}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Previous Product"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Next Product"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Auto-Slide Progress Bar */}
            <div className="w-full h-1 bg-white/5 overflow-hidden my-2 rounded-full">
              <motion.div
                key={`progress-${currentIndex}-${isPaused}`}
                initial={{ width: '0%' }}
                animate={{ width: isPaused ? '100%' : '100%' }}
                transition={{ duration: isPaused ? 0 : 2.8, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-[#E5A93C] to-[#F5C563]"
              />
            </div>

            {/* ANIMATED PRODUCT DISPLAY STAGE */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center overflow-hidden my-3 rounded-2xl bg-gradient-to-b from-[#141A28] to-[#0A0D15] border border-white/5 shadow-inner">
              
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentProduct.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6"
                >
                  {/* Floating Levitation Effect */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={currentProduct.image}
                      alt={currentProduct.title}
                      className="max-h-full max-w-full object-contain rounded-xl drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                    />

                    {/* Badge Overlay */}
                    <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-xs font-bold text-[#F5C563] shadow-md flex items-center space-x-1">
                      <span>{currentProduct.badge}</span>
                    </div>

                    {/* Price Pill Overlay */}
                    <div className="absolute bottom-2 right-2 bg-black/85 backdrop-blur-md px-3 py-1 rounded-xl border border-[#E5A93C]/40 text-xs font-black text-white shadow-lg">
                      <span className="text-slate-400 text-[10px] mr-1 font-normal">Starting</span>
                      <span className="text-[#F5C563]">{currentProduct.price}</span>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* PRODUCT DETAILS CARD */}
            <div className="pt-2 pb-1 space-y-1.5 text-left">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#F5C563] tracking-wider uppercase">
                  {currentProduct.category}
                </span>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Sublimation & DTF HD</span>
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-white leading-tight">
                {currentProduct.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                {currentProduct.desc}
              </p>
            </div>

            {/* PRIMARY CTA: CUSTOMIZE IN STUDIO BUTTON */}
            <div className="pt-3 border-t border-white/10">
              <button
                onClick={() => onOpenCustomizer(currentProduct.templateId)}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#E5A93C] via-[#F5C563] to-[#D48817] hover:brightness-110 active:scale-[0.98] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 cursor-pointer transition-all"
              >
                <Sparkles className="w-4 h-4 fill-black/20" />
                <span>Customize This in Live Studio (1-Click)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* PRODUCT QUICK SELECTOR PILLS */}
            <div className="pt-3 mt-2 border-t border-white/5 flex items-center justify-center gap-1.5 overflow-x-auto py-1 scrollbar-none">
              {SHOWCASE_PRODUCTS.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectProduct(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 flex-shrink-0 ${
                    currentIndex === idx
                      ? 'bg-[#E5A93C] text-black shadow-md'
                      : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                  title={p.title}
                >
                  <span>{p.icon}</span>
                  <span className="text-[11px]">{p.tag}</span>
                </button>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
