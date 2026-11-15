import React, { useState, useRef } from 'react';
import { 
  Sparkles, 
  RotateCw, 
  Flame, 
  Sun, 
  Lightbulb, 
  Palette, 
  ArrowRight, 
  CheckCircle2, 
  ShoppingBag,
  Sliders,
  Heart,
  Eye
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function Hero3DShowcase({ onOpenCustomizer, onQuickAddToCart }) {
  // Active 3D product model: 'mug' | 'lamp' | 'tshirt' | 'slate'
  const [activeModel, setActiveModel] = useState('mug');

  // 3D Mug state
  const [isHotCoffeePoured, setIsHotCoffeePoured] = useState(false);
  const [mugRotation, setMugRotation] = useState(15);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const initialRotation = useRef(0);

  // 3D Acrylic Lamp state
  const [lampColor, setLampColor] = useState('#F59E0B'); // Warm amber gold
  const [lampGlowIntensity, setLampGlowIntensity] = useState(90);
  const [lampPowered, setLampPowered] = useState(true);

  // T-Shirt color state
  const [tshirtColor, setTshirtColor] = useState('#0B0F17');

  // Mouse drag 360 degree rotation handler
  const handleMouseDown = (e) => {
    setIsDragging(true);
    dragStartX.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    initialRotation.current = mugRotation;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const currentX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const deltaX = currentX - dragStartX.current;
    setMugRotation(initialRotation.current + deltaX * 0.6);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section 
      id="showcase" 
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-6 pb-16 px-4 sm:px-6 lg:px-8"
      onMouseMove={handleMouseMove}
      onTouchMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchEnd={handleMouseUp}
    >
      {/* Background Ambient Luxury Light Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-[#E5A93C]/15 via-[#B47818]/10 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute -bottom-20 right-10 w-[450px] h-[450px] bg-amber-600/10 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute -top-10 left-10 w-[350px] h-[350px] bg-blue-600/5 rounded-full blur-[110px] pointer-events-none -z-10" />

      {/* Grid subtle background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Value Proposition & Emotional Hook */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-10">
          
          {/* Golden Crest Ribbon */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-[#E5A93C]/20 to-amber-500/10 border border-[#E5A93C]/40 text-[#F5C563] text-xs font-semibold tracking-wider uppercase shadow-inner">
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Creative Printing Studio • Luxury Gifting</span>
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
            Turn Your Memories into{' '}
            <span className="block mt-1 font-luxury gold-gradient-text drop-shadow-[0_4px_25px_rgba(229,169,60,0.3)]">
              Timeless Gifts.
            </span>
          </h1>

          {/* Secondary Taglines from the Photo */}
          <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
            <span className="text-[#F5C563] font-editorial italic text-xl">"Because Every Gift Tells a Story"</span>
            <br />
            Experience real-time 3D mockups. Upload your couple, family, or baby photos to craft bespoke Magic Mugs, Glowing 3D Heart Lamps, Stone Slates, and Luxury Apparel.
          </p>

          {/* Key Trust Highlights from Photo */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 max-w-lg mx-auto lg:mx-0">
            {[
              { label: 'High Quality Print', desc: 'Ultra-HD Sublimation' },
              { label: 'Premium Finish', desc: 'Luxury Packaging' },
              { label: 'Fast Service', desc: '24-48h Dispatch' },
              { label: 'Trusted Brand', desc: '100% Satisfaction' }
            ].map((item, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 backdrop-blur-sm text-left">
                <div className="flex items-center space-x-1 text-[#E5A93C]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold text-white leading-tight">{item.label}</span>
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5">{item.desc}</span>
              </div>
            ))}
          </div>

          {/* CTAs: Interactive Customizer & WhatsApp Order */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={() => onOpenCustomizer()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#E5A93C] via-[#F5C563] to-[#D48817] text-black font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-[#E5A93C]/25 hover:shadow-[#E5A93C]/45 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2 cursor-pointer group"
            >
              <Sparkles className="w-4 h-4 fill-black/20 group-hover:rotate-12 transition-transform" />
              <span>Launch 3D Customizer</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello!%20I%20want%20to%20order%20a%20personalized%20gift%20from%20Creative%20Printing%20Studio.`}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-[#111726]/90 border border-[#E5A93C]/30 text-white font-semibold text-sm hover:bg-[#162035] hover:border-[#E5A93C]/60 transition-all flex items-center justify-center space-x-2.5"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Direct WhatsApp Order</span>
            </a>
          </div>

          {/* Client contact snippet from image */}
          <div className="pt-2 text-xs text-slate-400 flex items-center justify-center lg:justify-start space-x-3">
            <span>Call/WhatsApp:</span>
            <span className="text-[#F5C563] font-mono font-bold">+91 {CLIENT_CONTACT.phone1}</span>
            <span>•</span>
            <span className="text-[#F5C563] font-mono font-bold">+91 {CLIENT_CONTACT.phone2}</span>
          </div>
        </div>

        {/* Right Column: Next-Level Interactive 3D Mockup Studio */}
        <div className="lg:col-span-6 relative">
          
          {/* Model Switcher Tabs */}
          <div className="flex items-center justify-center space-x-2 mb-4 bg-[#0F1420]/80 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl max-w-md mx-auto">
            {[
              { id: 'mug', label: 'Magic Mug', icon: '☕' },
              { id: 'lamp', label: '3D Heart Lamp', icon: '💡' },
              { id: 'tshirt', label: 'Bio T-Shirt', icon: '👕' },
              { id: 'slate', label: 'Rock Slate', icon: '🗿' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveModel(tab.id)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                  activeModel === tab.id
                    ? 'bg-gradient-to-r from-[#E5A93C] to-[#B47818] text-black shadow-md shadow-[#E5A93C]/20'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 3D Showcase Glass Pedestal Stage */}
          <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#111728]/90 via-[#0B0F19]/95 to-[#070A10] border border-[#E5A93C]/30 shadow-2xl shadow-black/90 overflow-hidden">
            
            {/* Top Stage Badges */}
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  Interactive 3D Preview
                </span>
              </div>
              <span className="text-[11px] text-slate-400 flex items-center space-x-1">
                <RotateCw className="w-3 h-3 text-[#E5A93C]" />
                <span>Drag to Rotate 360°</span>
              </span>
            </div>

            {/* 3D VISUALIZER CANVAS AREA */}
            <div 
              className="relative h-[340px] sm:h-[400px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
              onMouseDown={handleMouseDown}
              onTouchStart={handleMouseDown}
            >

              {/* Light floor reflector */}
              <div className="absolute bottom-6 w-64 h-16 bg-[#E5A93C]/10 rounded-full blur-2xl transform rotate-x-60 pointer-events-none" />

              {/* MODEL 1: 3D MAGIC REVEAL MUG */}
              {activeModel === 'mug' && (
                <div 
                  className="relative transition-transform duration-100 ease-out preserve-3d"
                  style={{
                    transform: `rotateY(${mugRotation}deg) rotateX(6deg)`
                  }}
                >
                  {/* Mug Cylinder Body */}
                  <div className="relative w-52 h-64 rounded-2xl bg-gradient-to-r from-[#202738] via-[#0D121D] to-[#252E42] border-2 border-white/10 shadow-2xl overflow-hidden flex items-center justify-center">
                    
                    {/* Realistic Gloss Highlights */}
                    <div className="absolute inset-y-0 left-4 w-6 bg-gradient-to-r from-white/30 to-transparent blur-[2px] pointer-events-none z-20" />
                    <div className="absolute inset-y-0 right-8 w-4 bg-gradient-to-l from-white/15 to-transparent blur-[1px] pointer-events-none z-20" />

                    {/* Thermal Sensitive Magic Reveal Layer */}
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-3">
                      {/* Photo that gets revealed */}
                      <img 
                        src="/banner.jpg" 
                        alt="Creative Printing Couple Photo" 
                        className={`w-full h-44 object-cover rounded-lg shadow-inner transition-opacity duration-1000 ${
                          isHotCoffeePoured ? 'opacity-100' : 'opacity-10'
                        }`}
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80";
                        }}
                      />

                      {/* Custom Printed Slogan Overlay */}
                      <div className={`mt-2 transition-all duration-700 text-center ${
                        isHotCoffeePoured ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-2'
                      }`}>
                        <p className="font-script text-base text-[#F5C563] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                          "Together Forever"
                        </p>
                        <p className="text-[10px] tracking-widest uppercase text-white/90 font-bold">
                          Rohit & Priya • 14.02.2026
                        </p>
                      </div>

                      {/* Cold Black Thermal Mask */}
                      {!isHotCoffeePoured && (
                        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0D14] via-[#111724] to-[#0A0D14] flex flex-col items-center justify-center p-4 text-center">
                          <Flame className="w-8 h-8 text-amber-500/40 mb-2 animate-bounce" />
                          <p className="text-xs font-semibold text-slate-300">
                            Magic Thermal Mask Active
                          </p>
                          <p className="text-[11px] text-[#E5A93C] mt-1">
                            Click "Pour Hot Coffee" below to reveal hidden photo!
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Mug Handle */}
                    <div className="absolute -right-8 top-12 w-12 h-36 rounded-r-3xl border-8 border-[#252E42] shadow-2xl z-10" />
                  </div>
                </div>
              )}

              {/* MODEL 2: 3D ACRYLIC HEART LED LAMP */}
              {activeModel === 'lamp' && (
                <div className="relative flex flex-col items-center">
                  
                  {/* Glowing Acrylic Heart Plate */}
                  <div 
                    className={`relative w-56 h-60 flex items-center justify-center rounded-3xl transition-all duration-500 ${
                      lampPowered 
                        ? 'bg-gradient-to-t from-white/10 via-transparent to-white/5 border border-white/30 backdrop-blur-md' 
                        : 'bg-white/5 border border-white/10 opacity-40'
                    }`}
                    style={{
                      boxShadow: lampPowered 
                        ? `0 0 ${lampGlowIntensity * 0.7}px ${lampColor}, inset 0 0 20px ${lampColor}40`
                        : 'none'
                    }}
                  >
                    {/* Laser Engraved Portrait Silhouette & Text inside Heart */}
                    <div className="text-center p-4">
                      <Heart 
                        className={`w-28 h-28 mx-auto transition-all duration-300 ${lampPowered ? 'animate-pulse' : ''}`}
                        style={{
                          color: lampPowered ? lampColor : '#64748B',
                          filter: lampPowered ? `drop-shadow(0 0 16px ${lampColor})` : 'none'
                        }}
                      />
                      <div className="mt-2 space-y-0.5">
                        <p 
                          className="font-luxury text-sm font-bold tracking-widest uppercase transition-colors"
                          style={{ color: lampPowered ? '#FFFFFF' : '#94A3B8' }}
                        >
                          Aman ❤️ Shreya
                        </p>
                        <p 
                          className="font-script text-lg transition-colors"
                          style={{ color: lampPowered ? lampColor : '#64748B' }}
                        >
                          "You are my today & all tomorrows"
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Teak Wood Base Pedestal with embedded LED strip */}
                  <div className="w-64 h-10 mt-1 rounded-xl bg-gradient-to-r from-[#5B3A1E] via-[#85542B] to-[#5B3A1E] border-t border-amber-400/40 shadow-2xl flex items-center justify-center">
                    <div 
                      className="w-48 h-1.5 rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: lampPowered ? lampColor : '#334155',
                        boxShadow: lampPowered ? `0 0 15px ${lampColor}` : 'none'
                      }}
                    />
                  </div>
                </div>
              )}

              {/* MODEL 3: BIO-WASHED CUSTOM T-SHIRT */}
              {activeModel === 'tshirt' && (
                <div className="relative flex flex-col items-center">
                  <div 
                    className="relative w-64 h-72 rounded-t-3xl border border-white/10 shadow-2xl flex items-center justify-center transition-colors duration-300 overflow-hidden"
                    style={{ backgroundColor: tshirtColor }}
                  >
                    {/* T-Shirt Neck collar */}
                    <div className="absolute top-0 w-24 h-10 rounded-b-full border-4 border-white/20 bg-[#07090E]" />

                    {/* Printed Photo Center Graphic */}
                    <div className="w-36 h-40 bg-black/40 rounded-lg p-2 border border-white/10 flex flex-col items-center justify-center shadow-inner mt-4">
                      <img 
                        src="/banner.jpg" 
                        alt="Custom Shirt Graphic" 
                        className="w-full h-28 object-cover rounded shadow"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80";
                        }}
                      />
                      <span className="font-editorial text-[10px] text-[#F5C563] mt-1 font-semibold">
                        Better Together ❤️
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* MODEL 4: NATURAL ROCK SLATE */}
              {activeModel === 'slate' && (
                <div className="relative transform rotate-2">
                  <div className="w-64 h-56 bg-gradient-to-br from-[#1E232E] via-[#121620] to-[#252C3B] rounded-xl border-4 border-dashed border-[#576075] p-3 shadow-2xl">
                    <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/10">
                      <img 
                        src="/banner.jpg" 
                        alt="Rock Slate Photo" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80";
                        }}
                      />
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 to-transparent p-2 text-center">
                        <p className="font-luxury text-xs text-[#F5C563] font-bold">Eternal Love • Rock Solid</p>
                      </div>
                    </div>
                  </div>
                  {/* Two Desktop Pedestal Stands */}
                  <div className="flex justify-between px-10 -mt-2">
                    <div className="w-5 h-7 bg-black rounded shadow-lg border border-white/20"></div>
                    <div className="w-5 h-7 bg-black rounded shadow-lg border border-white/20"></div>
                  </div>
                </div>
              )}

            </div>

            {/* INTERACTIVE CONTROLS TRAY FOR THE ACTIVE MODEL */}
            <div className="mt-4 pt-4 border-t border-white/10">
              {activeModel === 'mug' && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <button
                    onClick={() => setIsHotCoffeePoured(!isHotCoffeePoured)}
                    className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                      isHotCoffeePoured 
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40' 
                        : 'bg-amber-500/20 text-[#F5C563] border border-amber-500/40 hover:bg-amber-500/30'
                    }`}
                  >
                    <Flame className={`w-4 h-4 ${isHotCoffeePoured ? 'animate-bounce text-rose-400' : 'text-amber-400'}`} />
                    <span>{isHotCoffeePoured ? 'Cooldown Mug (Hide Photo)' : 'Pour Hot Coffee ☕ (Reveal Photo)'}</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setMugRotation(prev => prev - 45)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300"
                    >
                      ↺ Rotate Left
                    </button>
                    <button
                      onClick={() => setMugRotation(prev => prev + 45)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300"
                    >
                      ↻ Rotate Right
                    </button>
                  </div>
                </div>
              )}

              {activeModel === 'lamp' && (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400">LED Color:</span>
                    {[
                      { hex: '#F59E0B', label: 'Warm Gold' },
                      { hex: '#F43F5E', label: 'Rose Red' },
                      { hex: '#06B6D4', label: 'Moonlight Cyan' },
                      { hex: '#A855F7', label: 'Neon Purple' }
                    ].map(c => (
                      <button
                        key={c.hex}
                        onClick={() => { setLampColor(c.hex); setLampPowered(true); }}
                        className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                          lampColor === c.hex ? 'scale-125 border-white' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.label}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setLampPowered(!lampPowered)}
                    className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/15 text-white flex items-center space-x-1.5 cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lampPowered ? 'Turn Off Light' : 'Turn On Light'}</span>
                  </button>
                </div>
              )}

              {activeModel === 'tshirt' && (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400">Fabric Color:</span>
                    {[
                      { hex: '#0B0F17', label: 'Obsidian Black' },
                      { hex: '#F8FAFC', label: 'Pure White' },
                      { hex: '#1E3A8A', label: 'Royal Navy' },
                      { hex: '#881337', label: 'Deep Maroon' }
                    ].map(c => (
                      <button
                        key={c.hex}
                        onClick={() => setTshirtColor(c.hex)}
                        className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                          tshirtColor === c.hex ? 'scale-125 border-[#E5A93C]' : 'border-white/20'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.label}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono text-[#F5C563]">100% Bio-Washed Cotton</span>
                </div>
              )}

              {activeModel === 'slate' && (
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Authentic Natural Mountain Rock Slate</span>
                  <span className="text-emerald-400 font-semibold">Gloss Waterproof Coat</span>
                </div>
              )}
            </div>

            {/* Quick Action Button below 3D Stage */}
            <div className="mt-4 pt-3 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400">Starting from</span>
                <p className="text-lg font-bold text-white">
                  ₹{activeModel === 'mug' ? '399' : activeModel === 'lamp' ? '899' : activeModel === 'tshirt' ? '499' : '649'}
                  <span className="text-xs text-slate-500 line-through ml-2">₹1,299</span>
                </p>
              </div>

              <button
                onClick={() => onOpenCustomizer(activeModel)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all flex items-center space-x-1.5 cursor-pointer shadow-lg shadow-[#E5A93C]/20"
              >
                <Sparkles className="w-3.5 h-3.5 fill-black/30" />
                <span>Customize This Now</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

