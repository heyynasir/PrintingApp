import React, { useState, useEffect } from 'react';
import { 
  X, 
  Upload, 
  Sparkles, 
  RotateCw, 
  Type, 
  Phone, 
  ShoppingBag, 
  Check, 
  Sliders, 
  Eye, 
  Layers,
  Shirt,
  Coffee,
  Sun,
  Image,
  ArrowUp,
  ArrowDown,
  Move,
  CheckCircle2,
  Trash2,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from 'lucide-react';
import ProductVisualizerCanvas from './ProductVisualizerCanvas';
import { CLIENT_CONTACT } from '../data/products';

const TEMPLATES = [
  { id: 'tshirt', name: 'Custom Apparel / Jersey', price: 499, basePrice: 499, icon: Shirt, defaultImg: '/mockups/mockup-jersey.jpg' },
  { id: 'mug', name: 'Couple & Magic Mugs', price: 299, basePrice: 299, icon: Coffee, defaultImg: '/products/couple-mugs.jpg' },
  { id: 'bottle', name: 'Sports Sipper Bottle', price: 449, basePrice: 449, icon: Coffee, defaultImg: '/products/sipper-bottles.jpg' },
  { id: 'stone', name: 'Rock Slate Plaque', price: 649, basePrice: 649, icon: Layers, defaultImg: '/products/rock-slate.jpg' },
  { id: 'mousepad', name: 'HD Photo Mousepad', price: 249, basePrice: 249, icon: Layers, defaultImg: '/products/mousepad.jpg' },
  { id: 'keychain', name: 'Photo Keychains', price: 149, basePrice: 149, icon: Image, defaultImg: '/products/keychains.jpg' }
];

const TSHIRT_STYLES = [
  { id: 'round-neck', label: 'Round Neck', desc: '100% Bio-Washed Cotton', icon: '👕' },
  { id: 'polo', label: 'Collar Polo', desc: 'Button Placket & Rib Collar', icon: '👔' },
  { id: 'sports-jersey', label: 'Sports Jersey', desc: 'IPL Dry-Fit Athletic Pattern', icon: '🏏' }
];

const SHIRT_COLORS = [
  { hex: '#FFFFFF', label: 'Pure White (As in photo)' },
  { hex: '#0B0F17', label: 'Obsidian Black' },
  { hex: '#1E3A8A', label: 'Royal Navy' },
  { hex: '#881337', label: 'Deep Maroon' },
  { hex: '#14532D', label: 'Forest Green' },
  { hex: '#475569', label: 'Charcoal Grey' }
];

const FONTS = [
  { id: 'Space Grotesk', name: 'Athletic Varsity (IPL)', style: 'font-mono' },
  { id: 'Cinzel', name: 'Royal Gold Luxury', style: 'font-luxury' },
  { id: 'Outfit', name: 'Clean Modern', style: 'font-sans' },
  { id: 'Dancing Script', name: 'Romantic Cursive', style: 'font-script' },
  { id: 'Playfair Display', name: 'Classic Editorial', style: 'font-editorial' }
];

const TEXT_COLORS = [
  { hex: '#0B0F17', name: 'Jet Black' },
  { hex: '#FFFFFF', name: 'Pure White' },
  { hex: '#F5C563', name: 'Champagne Gold' },
  { hex: '#F43F5E', name: 'Crimson Red' },
  { hex: '#1E3A8A', name: 'Royal Navy' },
  { hex: '#0284C7', name: 'Cyan Blue' }
];

const TSHIRT_SIZES = ['S (38")', 'M (40")', 'L (42")', 'XL (44")', 'XXL (46")'];

export default function LiveCustomizerModal({ isOpen, onClose, initialProduct = 'tshirt', onAddToCart }) {
  const foundTemplate = TEMPLATES.find(t => t.id === initialProduct) || TEMPLATES[0];
  const [activeTemplate, setActiveTemplate] = useState(foundTemplate);

  // 3 Photorealistic Styles: Round Neck, Collar Polo, Sports Jersey
  const [selectedStyle, setSelectedStyle] = useState('sports-jersey');

  // Active editor tab in right panel: 'front' | 'back'
  const [activeSideTab, setActiveSideTab] = useState('front');

  // Perspective: Front / Back
  const [activeView, setActiveView] = useState('front');
  const [selectedShirtColor, setSelectedShirtColor] = useState(SHIRT_COLORS[0].hex);
  const [selectedSize, setSelectedSize] = useState(TSHIRT_SIZES[1]);

  // FRONT DATA (Saved persistently in state)
  const [frontHeading, setFrontHeading] = useState('CREATIVE STUDIO');
  const [frontSubtext, setFrontSubtext] = useState('Custom Printing');
  const [frontFont, setFrontFont] = useState(FONTS[0].id);
  const [frontTextColor, setFrontTextColor] = useState('#FFFFFF'); // Sports jersey has dark pattern, white text pops!
  const [frontFontSize, setFrontFontSize] = useState(24);
  const [frontOffsetX, setFrontOffsetX] = useState(0);
  const [frontOffsetY, setFrontOffsetY] = useState(0);
  const [frontPhoto, setFrontPhoto] = useState(null);
  const [frontImageScale, setFrontImageScale] = useState(100);

  // BACK DATA (Saved persistently in state)
  const [backHeading, setBackHeading] = useState('NASIR');
  const [backJerseyNumber, setBackJerseyNumber] = useState('07');
  const [backFont, setBackFont] = useState(FONTS[0].id);
  const [backTextColor, setBackTextColor] = useState('#FFFFFF');
  const [backFontSize, setBackFontSize] = useState(26);
  const [backOffsetX, setBackOffsetX] = useState(0);
  const [backOffsetY, setBackOffsetY] = useState(0);
  const [backPhoto, setBackPhoto] = useState(null);
  const [backImageScale, setBackImageScale] = useState(100);

  // General Non-T-Shirt State
  const [generalPhoto, setGeneralPhoto] = useState(null);
  const [generalPhotos, setGeneralPhotos] = useState([]); // Array of 1 to 4 photos
  const [generalPhotoScale, setGeneralPhotoScale] = useState(100);
  const [generalHeading, setGeneralHeading] = useState('Together Forever');
  const [generalSubtext, setGeneralSubtext] = useState('Happy Anniversary');
  const [generalFont, setGeneralFont] = useState(FONTS[4].id);
  const [generalTextColor, setGeneralTextColor] = useState('#0B0F17');
  const [generalFontSize, setGeneralFontSize] = useState(20);
  const [generalOffsetX, setGeneralOffsetX] = useState(0);
  const [generalOffsetY, setGeneralOffsetY] = useState(0);

  useEffect(() => {
    const t = TEMPLATES.find(x => x.id === initialProduct);
    if (t) {
      setActiveTemplate(t);
      if (t.defaultImg) {
        setGeneralPhoto(t.defaultImg);
        setGeneralPhotos([t.defaultImg]);
      }
    }
  }, [initialProduct]);

  // Switch to side helper
  const handleSelectSide = (side) => {
    setActiveSideTab(side);
    setActiveView(side);
  };

  // Double Side Price
  const isBothSidesPrinted = activeTemplate.id === 'tshirt' && Boolean(
    (frontHeading || frontPhoto) && (backHeading || backJerseyNumber || backPhoto)
  );
  const currentPrice = activeTemplate.id === 'tshirt'
    ? (selectedStyle === 'sports-jersey' ? (isBothSidesPrinted ? 649 : 549) : (isBothSidesPrinted ? 599 : 499))
    : activeTemplate.price;

  // Handle Photo Upload (Supports Multiple Photos for Mugs/Gifts)
  const handlePhotoUpload = (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (activeTemplate.id === 'tshirt') {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (activeSideTab === 'front') {
          setFrontPhoto(reader.result);
        } else {
          setBackPhoto(reader.result);
        }
      };
      reader.readAsDataURL(files[0]);
    } else {
      // Multiple photos for Mugs, Bottles, Stones (Up to 4)
      const fileList = Array.from(files).slice(0, 4);
      fileList.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setGeneralPhotos(prev => {
            const next = [...prev, reader.result].slice(0, 4);
            return next;
          });
          setGeneralPhoto(reader.result);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleRemoveGeneralPhoto = (idx) => {
    setGeneralPhotos(prev => {
      const next = prev.filter((_, i) => i !== idx);
      setGeneralPhoto(next.length > 0 ? next[0] : null);
      return next;
    });
  };

  const handleClearAllGeneralPhotos = () => {
    setGeneralPhotos([]);
    setGeneralPhoto(null);
  };

  // Reset Position to Center
  const handleResetPosition = () => {
    if (activeTemplate.id === 'tshirt') {
      if (activeSideTab === 'front') {
        setFrontOffsetX(0);
        setFrontOffsetY(0);
      } else {
        setBackOffsetX(0);
        setBackOffsetY(0);
      }
    } else {
      setGeneralOffsetX(0);
      setGeneralOffsetY(0);
    }
  };

  // WhatsApp Order
  const handleWhatsAppOrder = () => {
    let msg = `*CUSTOM APPAREL / JERSEY ORDER INQUIRY* 🎁\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `*Product:* ${activeTemplate.name}\n`;
    if (activeTemplate.id === 'tshirt') {
      msg += `*Style:* ${TSHIRT_STYLES.find(s => s.id === selectedStyle)?.label}\n`;
      msg += `*Size:* ${selectedSize}\n`;
      if (selectedStyle !== 'sports-jersey') {
        msg += `*Fabric Color:* ${SHIRT_COLORS.find(c => c.hex === selectedShirtColor)?.label || 'White'}\n`;
      }
      msg += `━━━━━━━━━━━━━━━━━━━━\n`;
      msg += `*FRONT PRINT SPECIFICATIONS:*\n`;
      msg += `• Front Text: "${frontHeading || 'None'}"\n`;
      msg += `• Subtitle: "${frontSubtext || 'None'}"\n`;
      msg += `• Vertical Offset: ${frontOffsetY}px\n`;
      msg += `━━━━━━━━━━━━━━━━━━━━\n`;
      msg += `*BACK PRINT SPECIFICATIONS:*\n`;
      msg += `• Back Name: "${backHeading || 'None'}"\n`;
      msg += `• Jersey Number: "${backJerseyNumber || 'None'}"\n`;
      msg += `• Vertical Offset: ${backOffsetY}px\n`;
    } else {
      msg += `*Custom Text:* "${generalHeading}"\n`;
    }
    msg += `*Total Price:* ₹${currentPrice}\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `Hello Creative Printing Studio! Please confirm my customized order design.`;

    window.open(`https://wa.me/91${CLIENT_CONTACT.phone1}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  // Add to Cart
  const handleAddToCart = () => {
    const item = {
      id: `custom-${Date.now()}`,
      name: `${activeTemplate.name} (${selectedStyle === 'sports-jersey' ? 'IPL Sports Jersey' : selectedStyle === 'polo' ? 'Collar Polo' : 'Round Neck'})`,
      price: currentPrice,
      image: activeTemplate.id === 'tshirt' ? '/mockups/mockup-jersey.jpg' : generalPhoto,
      isCustomized: true,
      customHeading: activeTemplate.id === 'tshirt' ? `Front: "${frontHeading}" | Back: "${backHeading} #${backJerseyNumber}"` : generalHeading,
      size: selectedSize,
      color: selectedShirtColor,
      quantity: 1,
      category: activeTemplate.id
    };
    onAddToCart(item);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-xl overflow-y-auto">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl rounded-3xl bg-[#080B11] border border-[#E5A93C]/40 shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-[#0D121D]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#E5A93C] to-[#B47818] flex items-center justify-center text-black font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white font-luxury">
                Live Photorealistic Studio <span className="gold-gradient-text">• Front & Back Sync</span>
              </h3>
              <p className="text-[11px] text-slate-400">
                Front and Back data are both saved and rendered simultaneously in real-time.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Template Selector Strip */}
        <div className="flex items-center space-x-2 px-4 py-2.5 border-b border-white/10 bg-black/40 overflow-x-auto scrollbar-none">
          <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold whitespace-nowrap pl-1">
            Choose Gift:
          </span>
          {TEMPLATES.map(t => (
            <button
              key={t.id}
              onClick={() => {
                setActiveTemplate(t);
                if (t.defaultImg) {
                  setGeneralPhoto(t.defaultImg);
                  setGeneralPhotos([t.defaultImg]);
                }
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 flex-shrink-0 ${
                activeTemplate.id === t.id
                  ? 'bg-[#E5A93C] text-black shadow-md'
                  : 'bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
              <span>{t.name}</span>
              <span className="text-[10px] opacity-75 font-normal">₹{t.price}</span>
            </button>
          ))}
        </div>

        {/* Modal Split View */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
          
          {/* LEFT COLUMN: PHOTOREALISTIC CANVAS (Both Front & Back render together on Jersey) */}
          <div className="lg:col-span-6 p-4 sm:p-6 bg-gradient-to-b from-[#0C101B] to-[#070A10] flex flex-col items-center justify-between border-b lg:border-b-0 lg:border-r border-white/10 relative">
            
            {/* Live Synchronized Status Bar */}
            <div className="w-full flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1.5 text-[11px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="font-semibold">
                  {activeTemplate.id === 'tshirt' ? 'Both Front & Back Data Saved Live!' : 'Live Sublimation Mockup Active'}
                </span>
              </div>

              {/* View Switcher (For T-shirt only) */}
              {activeTemplate.id === 'tshirt' ? (
                <div className="inline-flex rounded-xl bg-black/60 p-1 border border-white/10">
                  <button
                    onClick={() => handleSelectSide('front')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeSideTab === 'front'
                        ? 'bg-[#E5A93C] text-black shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    👕 Front
                  </button>
                  <button
                    onClick={() => handleSelectSide('back')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      activeSideTab === 'back'
                        ? 'bg-[#E5A93C] text-black shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    🔄 Back
                  </button>
                </div>
              ) : (
                <div className="text-[11px] text-[#F5C563] font-semibold flex items-center space-x-1 bg-black/60 px-2.5 py-1 rounded-xl border border-white/10">
                  <Sparkles className="w-3 h-3 text-[#E5A93C]" />
                  <span>Interactive Studio Preview</span>
                </div>
              )}
            </div>

            {/* PHOTOREALISTIC CANVAS */}
            <div className="w-full my-auto flex items-center justify-center py-1">
              <ProductVisualizerCanvas
                productType={activeTemplate.id}
                styleType={selectedStyle}
                view={selectedStyle === 'sports-jersey' ? 'dual' : activeView}
                shirtColor={selectedShirtColor}
                
                frontText={frontHeading}
                frontSubtext={frontSubtext}
                frontFont={frontFont}
                frontTextColor={selectedStyle === 'sports-jersey' ? frontTextColor : (selectedShirtColor === '#FFFFFF' ? '#0B0F17' : frontTextColor)}
                frontFontSize={frontFontSize}
                frontOffsetX={frontOffsetX}
                frontOffsetY={frontOffsetY}
                onUpdateFrontOffset={({ x, y }) => {
                  setFrontOffsetX(Math.max(-75, Math.min(75, x)));
                  setFrontOffsetY(Math.max(-85, Math.min(110, y)));
                }}
                frontImage={frontPhoto}
                frontImageScale={frontImageScale}

                backText={backHeading}
                backJerseyNumber={backJerseyNumber}
                backFont={backFont}
                backTextColor={selectedStyle === 'sports-jersey' ? backTextColor : (selectedShirtColor === '#FFFFFF' ? '#0B0F17' : backTextColor)}
                backFontSize={backFontSize}
                backOffsetX={backOffsetX}
                backOffsetY={backOffsetY}
                onUpdateBackOffset={({ x, y }) => {
                  setBackOffsetX(Math.max(-75, Math.min(75, x)));
                  setBackOffsetY(Math.max(-80, Math.min(110, y)));
                }}
                backImage={backPhoto}
                backImageScale={backImageScale}

                photos={generalPhotos}
                generalPhoto={generalPhoto}
                generalPhotoScale={generalPhotoScale}
                generalHeading={generalHeading}
                generalSubtext={generalSubtext}
                generalFont={generalFont}
                generalTextColor={generalTextColor}
                generalFontSize={generalFontSize}
                generalOffsetX={generalOffsetX}
                generalOffsetY={generalOffsetY}
                onUpdateGeneralOffset={({ x, y }) => {
                  setGeneralOffsetX(Math.max(-90, Math.min(90, x)));
                  setGeneralOffsetY(Math.max(-100, Math.min(100, y)));
                }}
              />
            </div>

            {/* Position Height & Nudge Controls */}
            <div className="w-full mt-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-[11px] text-slate-400">
                  Adjust {activeTemplate.id === 'tshirt' ? (activeSideTab === 'front' ? 'Front' : 'Back') : 'Print'} Height:
                </span>
                <button
                  onClick={() => {
                    if (activeTemplate.id === 'tshirt') {
                      if (activeSideTab === 'front') setFrontOffsetY(prev => Math.max(-85, prev - 8));
                      else setBackOffsetY(prev => Math.max(-80, prev - 8));
                    } else {
                      setGeneralOffsetY(prev => Math.max(-100, prev - 8));
                    }
                  }}
                  className="p-1 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (activeTemplate.id === 'tshirt') {
                      if (activeSideTab === 'front') setFrontOffsetY(prev => Math.min(110, prev + 8));
                      else setBackOffsetY(prev => Math.min(110, prev + 8));
                    } else {
                      setGeneralOffsetY(prev => Math.min(100, prev + 8));
                    }
                  }}
                  className="p-1 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={handleResetPosition}
                className="px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-[10px] text-slate-300 cursor-pointer"
              >
                Reset Center
              </button>

              <div className="text-right">
                <span className="text-[11px] text-slate-400">Total:</span>
                <span className="text-sm font-bold text-white font-mono ml-1.5">₹{currentPrice}</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: CONTROLS WITH PERSISTENT FRONT & BACK TABS */}
          <div className="lg:col-span-6 p-6 space-y-5 bg-[#090D14] overflow-y-auto max-h-[75vh]">
            
            {activeTemplate.id === 'tshirt' && (
              <>
                {/* 1. THREE APPAREL STYLES */}
                <div>
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                    1. Choose Apparel Style
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TSHIRT_STYLES.map(st => (
                      <button
                        key={st.id}
                        onClick={() => setSelectedStyle(st.id)}
                        className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          selectedStyle === st.id
                            ? 'bg-[#E5A93C]/15 border-[#E5A93C] text-white shadow-md shadow-amber-500/10'
                            : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span className="text-lg">{st.icon}</span>
                        <div className="mt-1">
                          <span className="text-xs font-bold block text-white leading-tight">{st.label}</span>
                          <span className="text-[10px] text-slate-400 block line-clamp-1">{st.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* FABRIC COLOR SELECTOR (Only for Round Neck and Polo) */}
                {selectedStyle !== 'sports-jersey' && (
                  <div>
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                      Choose Fabric Color
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SHIRT_COLORS.map(c => (
                        <button
                          key={c.hex}
                          onClick={() => {
                            setSelectedShirtColor(c.hex);
                            if (c.hex === '#FFFFFF') {
                              setFrontTextColor('#0B0F17');
                              setBackTextColor('#0B0F17');
                            } else {
                              setFrontTextColor('#FFFFFF');
                              setBackTextColor('#FFFFFF');
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium border flex items-center space-x-2 transition-all cursor-pointer ${
                            selectedShirtColor === c.hex
                              ? 'bg-white/15 border-[#E5A93C] text-white'
                              : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span className="w-3.5 h-3.5 rounded-full border border-black/40" style={{ backgroundColor: c.hex }} />
                          <span>{c.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. SELECT SIZE */}
                <div>
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                    2. Select Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TSHIRT_SIZES.map(s => (
                      <button
                        key={s}
                        onClick={() => setSelectedSize(s)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          selectedSize === s
                            ? 'bg-[#E5A93C] text-black border-[#E5A93C] shadow'
                            : 'bg-white/5 border-white/10 text-slate-300 hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. DUAL-SIDE EDITING PANEL (FRONT & BACK BOTH ALWAYS PRESERVED!) */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  
                  {/* Persistent Tabs: FRONT vs BACK */}
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#F5C563]">
                      3. Edit Design
                    </span>

                    <div className="flex items-center space-x-1.5 bg-black/60 p-1 rounded-xl border border-white/10">
                      <button
                        onClick={() => handleSelectSide('front')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                          activeSideTab === 'front'
                            ? 'bg-[#E5A93C] text-black shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <span>👕 Front Side</span>
                        {frontHeading && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                      </button>

                      <button
                        onClick={() => handleSelectSide('back')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                          activeSideTab === 'back'
                            ? 'bg-[#E5A93C] text-black shadow'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <span>🔄 Back Side</span>
                        {backHeading && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                      </button>
                    </div>
                  </div>

                  {/* ACTIVE TAB CONTENT */}
                  {activeSideTab === 'front' ? (
                    /* FRONT INPUTS */
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>Editing: <strong>FRONT CHEST PRINT</strong></span>
                        <span className="text-emerald-400">✓ Front text active</span>
                      </div>

                      <input
                        type="text"
                        placeholder="Type Front Main Heading / Name"
                        value={frontHeading}
                        onChange={(e) => setFrontHeading(e.target.value.toUpperCase())}
                        maxLength={25}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-bold focus:border-[#E5A93C] focus:outline-none uppercase"
                      />

                      <input
                        type="text"
                        placeholder="Type Front Slogan / Subtitle (Optional)"
                        value={frontSubtext}
                        onChange={(e) => setFrontSubtext(e.target.value)}
                        maxLength={35}
                        className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                      />

                      <div className="pt-1">
                        <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                          <span>Front Height Offset:</span>
                          <span className="font-mono text-white">{frontOffsetY}px</span>
                        </div>
                        <input
                          type="range"
                          min="-80"
                          max="110"
                          value={frontOffsetY}
                          onChange={(e) => setFrontOffsetY(Number(e.target.value))}
                          className="w-full accent-[#E5A93C] cursor-pointer"
                        />
                      </div>

                      {/* FRONT FONT SIZE ADJUSTMENT SLIDER (Min 10px as requested) */}
                      <div className="pt-1">
                        <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                          <span className="flex items-center space-x-1">
                            <Type className="w-3 h-3 text-[#E5A93C]" />
                            <span>Front Font Size:</span>
                          </span>
                          <span className="font-mono text-[#F5C563] font-bold">{frontFontSize}px</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => setFrontFontSize(prev => Math.max(10, prev - 2))}
                            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
                            title="Decrease Font Size"
                          >
                            A-
                          </button>
                          <input
                            type="range"
                            min="10"
                            max="46"
                            value={frontFontSize}
                            onChange={(e) => setFrontFontSize(Number(e.target.value))}
                            className="w-full accent-[#E5A93C] cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => setFrontFontSize(prev => Math.min(46, prev + 2))}
                            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
                            title="Increase Font Size"
                          >
                            A+
                          </button>
                        </div>
                      </div>

                      {/* FRONT PHOTO / LOGO SIZE CONTROLS (If logo is uploaded) */}
                      {frontPhoto && (
                        <div className="pt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2 mt-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <img
                                src={frontPhoto}
                                alt="Front Logo"
                                className="w-8 h-8 object-contain rounded bg-black/60 border border-white/10 p-0.5"
                              />
                              <div>
                                <span className="text-[11px] font-bold text-white block leading-tight">Front Custom Logo</span>
                                <span className="text-[9px] text-[#F5C563]">Active on chest</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setFrontPhoto(null)}
                              className="px-2 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10px] font-bold flex items-center space-x-1 cursor-pointer transition-colors"
                              title="Delete front logo"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </div>

                          {/* Logo Size (Small - Big) */}
                          <div>
                            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                              <span className="flex items-center space-x-1">
                                <ZoomIn className="w-3 h-3 text-[#E5A93C]" />
                                <span>Logo Size (Small / Big):</span>
                              </span>
                              <span className="font-mono text-[#F5C563] font-bold">{frontImageScale}%</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                type="button"
                                onClick={() => setFrontImageScale(prev => Math.max(30, prev - 10))}
                                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                                title="Make logo smaller"
                              >
                                <ZoomOut className="w-3.5 h-3.5" />
                              </button>
                              <input
                                type="range"
                                min="30"
                                max="220"
                                step="5"
                                value={frontImageScale}
                                onChange={(e) => setFrontImageScale(Number(e.target.value))}
                                className="w-full accent-[#E5A93C] cursor-pointer"
                              />
                              <button
                                type="button"
                                onClick={() => setFrontImageScale(prev => Math.min(220, prev + 10))}
                                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                                title="Make logo bigger"
                              >
                                <ZoomIn className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setFrontImageScale(100)}
                                className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 hover:text-white cursor-pointer font-mono"
                                title="Reset logo size to 100%"
                              >
                                100%
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* BACK INPUTS */
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>Editing: <strong>BACK NAME & JERSEY NUMBER</strong></span>
                        <span className="text-emerald-400">✓ Back text active</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          placeholder="Back Name (e.g. NASIR)"
                          value={backHeading}
                          onChange={(e) => setBackHeading(e.target.value.toUpperCase())}
                          maxLength={15}
                          className="col-span-2 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-bold focus:border-[#E5A93C] focus:outline-none uppercase"
                        />
                        <input
                          type="text"
                          placeholder="Jersey # (07)"
                          value={backJerseyNumber}
                          onChange={(e) => setBackJerseyNumber(e.target.value.toUpperCase())}
                          maxLength={3}
                          className="col-span-1 px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs text-center font-bold focus:border-[#E5A93C] focus:outline-none uppercase"
                        />
                      </div>

                      <div className="pt-1">
                        <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                          <span>Back Height Offset:</span>
                          <span className="font-mono text-white">{backOffsetY}px</span>
                        </div>
                        <input
                          type="range"
                          min="-80"
                          max="110"
                          value={backOffsetY}
                          onChange={(e) => setBackOffsetY(Number(e.target.value))}
                          className="w-full accent-[#E5A93C] cursor-pointer"
                        />
                      </div>

                      {/* BACK FONT SIZE ADJUSTMENT SLIDER (Min 10px as requested) */}
                      <div className="pt-1">
                        <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                          <span className="flex items-center space-x-1">
                            <Type className="w-3 h-3 text-[#E5A93C]" />
                            <span>Back Font Size:</span>
                          </span>
                          <span className="font-mono text-[#F5C563] font-bold">{backFontSize}px</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => setBackFontSize(prev => Math.max(10, prev - 2))}
                            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
                            title="Decrease Font Size"
                          >
                            A-
                          </button>
                          <input
                            type="range"
                            min="10"
                            max="50"
                            value={backFontSize}
                            onChange={(e) => setBackFontSize(Number(e.target.value))}
                            className="w-full accent-[#E5A93C] cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => setBackFontSize(prev => Math.min(50, prev + 2))}
                            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
                            title="Increase Font Size"
                          >
                            A+
                          </button>
                        </div>
                      </div>

                      {/* BACK PHOTO / LOGO SIZE CONTROLS (If graphic is uploaded) */}
                      {backPhoto && (
                        <div className="pt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 space-y-2 mt-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <img
                                src={backPhoto}
                                alt="Back Logo"
                                className="w-8 h-8 object-contain rounded bg-black/60 border border-white/10 p-0.5"
                              />
                              <div>
                                <span className="text-[11px] font-bold text-white block leading-tight">Back Custom Graphic</span>
                                <span className="text-[9px] text-[#F5C563]">Active on back</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setBackPhoto(null)}
                              className="px-2 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 text-[10px] font-bold flex items-center space-x-1 cursor-pointer transition-colors"
                              title="Delete back graphic"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </div>

                          {/* Logo Size (Small - Big) */}
                          <div>
                            <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                              <span className="flex items-center space-x-1">
                                <ZoomIn className="w-3 h-3 text-[#E5A93C]" />
                                <span>Graphic Size (Small / Big):</span>
                              </span>
                              <span className="font-mono text-[#F5C563] font-bold">{backImageScale}%</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                type="button"
                                onClick={() => setBackImageScale(prev => Math.max(30, prev - 10))}
                                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                                title="Make graphic smaller"
                              >
                                <ZoomOut className="w-3.5 h-3.5" />
                              </button>
                              <input
                                type="range"
                                min="30"
                                max="220"
                                step="5"
                                value={backImageScale}
                                onChange={(e) => setBackImageScale(Number(e.target.value))}
                                className="w-full accent-[#E5A93C] cursor-pointer"
                              />
                              <button
                                type="button"
                                onClick={() => setBackImageScale(prev => Math.min(220, prev + 10))}
                                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                                title="Make graphic bigger"
                              >
                                <ZoomIn className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setBackImageScale(100)}
                                className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 hover:text-white cursor-pointer font-mono"
                                title="Reset graphic size to 100%"
                              >
                                100%
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Font Style Selection */}
                  <div className="pt-2 border-t border-white/5">
                    <span className="text-[11px] text-slate-400 block mb-1.5">Choose Font:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {FONTS.map(f => (
                        <button
                          key={f.id}
                          onClick={() => activeSideTab === 'front' ? setFrontFont(f.id) : setBackFont(f.id)}
                          className={`p-2 rounded-xl text-left border text-xs cursor-pointer ${
                            (activeSideTab === 'front' ? frontFont === f.id : backFont === f.id)
                              ? 'bg-[#E5A93C]/20 border-[#E5A93C] text-[#F5C563]'
                              : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span className={`${f.style} font-bold text-xs block truncate`}>{f.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Text Color Selection */}
                  <div>
                    <span className="text-[11px] text-slate-400 block mb-1.5">Print Color:</span>
                    <div className="flex items-center space-x-2">
                      {TEXT_COLORS.map(tc => (
                        <button
                          key={tc.hex}
                          onClick={() => activeSideTab === 'front' ? setFrontTextColor(tc.hex) : setBackTextColor(tc.hex)}
                          className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                            (activeSideTab === 'front' ? frontTextColor === tc.hex : backTextColor === tc.hex)
                              ? 'scale-125 border-[#E5A93C]'
                              : 'border-white/20'
                          }`}
                          style={{ backgroundColor: tc.hex }}
                          title={tc.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4. Upload Graphic/Logo */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      4. Custom Photo or Logo
                    </label>
                    <span className="text-[10px] text-slate-400">
                      Target: <strong className="text-[#F5C563] uppercase">{activeSideTab} Side</strong>
                    </span>
                  </div>

                  {((activeSideTab === 'front' && frontPhoto) || (activeSideTab === 'back' && backPhoto)) ? (
                    <div className="p-3 rounded-2xl bg-white/[0.04] border border-[#E5A93C]/40 flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <img
                          src={activeSideTab === 'front' ? frontPhoto : backPhoto}
                          alt="Uploaded Graphic"
                          className="w-10 h-10 object-contain rounded-lg bg-black/50 border border-white/10 p-1"
                        />
                        <div>
                          <span className="text-xs font-bold text-white block">
                            {activeSideTab === 'front' ? 'Front Chest Logo Active' : 'Back Graphic Active'}
                          </span>
                          <span className="text-[10px] text-emerald-400 flex items-center space-x-1">
                            <span>✓ Ready to print</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <label className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer transition-colors flex items-center space-x-1">
                          <Upload className="w-3.5 h-3.5 text-[#E5A93C]" />
                          <span>Replace</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            if (activeSideTab === 'front') setFrontPhoto(null);
                            else setBackPhoto(null);
                          }}
                          className="p-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 cursor-pointer transition-colors"
                          title="Remove graphic"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center p-3.5 border-2 border-dashed border-[#E5A93C]/40 hover:border-[#E5A93C] rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer transition-all group">
                      <Upload className="w-4 h-4 text-[#E5A93C] mr-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-semibold text-white">
                        Upload custom logo/photo for <span className="text-[#F5C563] uppercase underline">{activeSideTab}</span> view (PNG/JPG)
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </>
            )}

            {/* NON-T-SHIRT SUBLIMATION PRODUCTS CUSTOMIZATION CONTROLS */}
            {activeTemplate.id !== 'tshirt' && (
              <div className="space-y-4">
                {/* Header banner */}
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#F5C563] uppercase tracking-wider font-bold block">
                      Customizing Gift
                    </span>
                    <span className="text-xs font-bold text-white">
                      {activeTemplate.name}
                    </span>
                  </div>
                  <span className="text-base font-black text-[#F5C563]">
                    ₹{activeTemplate.price}
                  </span>
                </div>

                {/* 1. Upload Custom Photos (Up to 4 Photos for Mugs/Gifts) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      1. Upload Photos ({generalPhotos.length}/4 Photos)
                    </label>
                    <span className="text-[10px] text-[#F5C563] font-semibold">
                      Full Wrap & Collage
                    </span>
                  </div>

                  {generalPhotos.length > 0 ? (
                    <div className="p-3 rounded-2xl bg-white/[0.04] border border-[#E5A93C]/40 space-y-3">
                      {/* Grid of Uploaded Photos */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {generalPhotos.map((photo, idx) => (
                          <div key={idx} className="relative group rounded-xl overflow-hidden bg-black/60 border border-white/10 p-1 aspect-square flex items-center justify-center">
                            <img
                              src={photo}
                              alt={`Upload ${idx + 1}`}
                              className="w-full h-full object-cover rounded-lg"
                            />
                            {/* Photo Number Pill */}
                            <span className="absolute top-1.5 left-1.5 bg-black/80 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold text-amber-400">
                              #{idx + 1}
                            </span>
                            {/* Delete button */}
                            <button
                              type="button"
                              onClick={() => handleRemoveGeneralPhoto(idx)}
                              className="absolute top-1.5 right-1.5 p-1 rounded-md bg-rose-600 hover:bg-rose-700 text-white shadow-md cursor-pointer transition-transform group-hover:scale-110"
                              title="Delete this photo"
                            >
                              <Trash2 className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        ))}

                        {/* Add Another Photo Slot if < 4 */}
                        {generalPhotos.length < 4 && (
                          <label className="rounded-xl border-2 border-dashed border-amber-400/40 hover:border-amber-400 bg-white/[0.02] hover:bg-white/[0.05] aspect-square flex flex-col items-center justify-center cursor-pointer transition-all p-1 text-center">
                            <Upload className="w-4 h-4 text-[#E5A93C] mb-1" />
                            <span className="text-[10px] font-bold text-white leading-tight">
                              + Add Photo
                            </span>
                            <span className="text-[8px] text-slate-400">
                              ({4 - generalPhotos.length} left)
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handlePhotoUpload}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>

                      {/* Photo Actions & Clear All */}
                      <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[11px]">
                        <span className="text-emerald-400 font-semibold">
                          ✓ {generalPhotos.length} {generalPhotos.length === 1 ? 'photo' : 'photos'} ready for sublimation
                        </span>
                        <button
                          type="button"
                          onClick={handleClearAllGeneralPhotos}
                          className="text-rose-400 hover:text-rose-300 text-[10px] font-bold cursor-pointer"
                        >
                          Clear All
                        </button>
                      </div>

                      {/* Photo Size Slider (Small - Big) */}
                      <div className="pt-1 border-t border-white/5">
                        <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                          <span className="flex items-center space-x-1">
                            <ZoomIn className="w-3 h-3 text-[#E5A93C]" />
                            <span>Photo Size / Scale:</span>
                          </span>
                          <span className="font-mono text-[#F5C563] font-bold">{generalPhotoScale}%</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => setGeneralPhotoScale(prev => Math.max(30, prev - 10))}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                            title="Make photo smaller"
                          >
                            <ZoomOut className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="range"
                            min="30"
                            max="200"
                            step="5"
                            value={generalPhotoScale}
                            onChange={(e) => setGeneralPhotoScale(Number(e.target.value))}
                            className="w-full accent-[#E5A93C] cursor-pointer"
                          />
                          <button
                            type="button"
                            onClick={() => setGeneralPhotoScale(prev => Math.min(200, prev + 10))}
                            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                            title="Make photo bigger"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setGeneralPhotoScale(100)}
                            className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 hover:text-white cursor-pointer font-mono"
                            title="Reset photo size to 100%"
                          >
                            100%
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center p-4 border-2 border-dashed border-[#E5A93C]/40 hover:border-[#E5A93C] rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer transition-all group">
                      <Upload className="w-5 h-5 text-[#E5A93C] mr-2.5 group-hover:scale-110 transition-transform" />
                      <div className="text-left">
                        <span className="text-xs font-semibold text-white block">
                          Upload Photos (Select 1 to 4 photos)
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Couples, family collage, memories (JPG/PNG up to 15MB)
                        </span>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                {/* 2. Custom Message / Names */}
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                    2. Custom Text / Message
                  </label>
                  
                  <input
                    type="text"
                    placeholder="Main Heading (e.g. Together Forever, Love You)"
                    value={generalHeading}
                    onChange={(e) => setGeneralHeading(e.target.value)}
                    maxLength={35}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-semibold focus:border-[#E5A93C] focus:outline-none"
                  />

                  <input
                    type="text"
                    placeholder="Subtitle or Date (e.g. 15.08.2024)"
                    value={generalSubtext}
                    onChange={(e) => setGeneralSubtext(e.target.value)}
                    maxLength={30}
                    className="w-full px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                  />

                  {/* Height Offset Slider */}
                  <div className="pt-1">
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>Height Offset:</span>
                      <span className="font-mono text-white">{generalOffsetY}px</span>
                    </div>
                    <input
                      type="range"
                      min="-90"
                      max="90"
                      value={generalOffsetY}
                      onChange={(e) => setGeneralOffsetY(Number(e.target.value))}
                      className="w-full accent-[#E5A93C] cursor-pointer"
                    />
                  </div>

                  {/* Font Size Slider (Min 10px) */}
                  <div className="pt-1">
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span className="flex items-center space-x-1">
                        <Type className="w-3 h-3 text-[#E5A93C]" />
                        <span>Font Size:</span>
                      </span>
                      <span className="font-mono text-[#F5C563] font-bold">{generalFontSize}px</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => setGeneralFontSize(prev => Math.max(10, prev - 2))}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 cursor-pointer"
                        title="Decrease Font Size"
                      >
                        A-
                      </button>
                      <input
                        type="range"
                        min="10"
                        max="46"
                        value={generalFontSize}
                        onChange={(e) => setGeneralFontSize(Number(e.target.value))}
                        className="w-full accent-[#E5A93C] cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => setGeneralFontSize(prev => Math.min(46, prev + 2))}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 cursor-pointer"
                        title="Increase Font Size"
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  {/* Font Choice */}
                  <div className="pt-2 border-t border-white/5">
                    <span className="text-[11px] text-slate-400 block mb-1.5">Choose Font:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {FONTS.map(f => (
                        <button
                          key={f.id}
                          onClick={() => setGeneralFont(f.id)}
                          className={`p-2 rounded-xl text-left border text-xs cursor-pointer ${
                            generalFont === f.id
                              ? 'bg-[#E5A93C]/20 border-[#E5A93C] text-[#F5C563]'
                              : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          <span className={`${f.style} font-bold text-xs block truncate`}>{f.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Print Color */}
                  <div>
                    <span className="text-[11px] text-slate-400 block mb-1.5">Print Color:</span>
                    <div className="flex items-center space-x-2">
                      {TEXT_COLORS.map(tc => (
                        <button
                          key={tc.hex}
                          onClick={() => setGeneralTextColor(tc.hex)}
                          className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                            generalTextColor === tc.hex
                              ? 'scale-125 border-[#E5A93C]'
                              : 'border-white/20'
                          }`}
                          style={{ backgroundColor: tc.hex }}
                          title={tc.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-300">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-emerald-400 font-bold block">✓ Permanent HD Sublimation</span>
                    <span className="text-[10px] text-slate-400">High gloss, scratch resistant</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                    <span className="text-[#F5C563] font-bold block">⚡ 24-48h Dispatch</span>
                    <span className="text-[10px] text-slate-400">Safe thermocol shockproof pack</span>
                  </div>
                </div>
              </div>
            )}

            {/* ACTION BUTTONS: DUAL CHECKOUT */}
            <div className="pt-4 border-t border-white/10 space-y-2.5">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-emerald-950/40 cursor-pointer transition-all active:scale-95"
              >
                <Phone className="w-4 h-4" />
                <span>Order via WhatsApp (+91 {CLIENT_CONTACT.phone1})</span>
              </button>

              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#E5A93C] via-[#F5C563] to-[#D48817] text-black font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-amber-500/20 hover:brightness-110 flex items-center justify-center space-x-2 cursor-pointer transition-all active:scale-95"
              >
                <ShoppingBag className="w-4 h-4 fill-black/20" />
                <span>Add Customized Apparel to Cart (₹{currentPrice})</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
