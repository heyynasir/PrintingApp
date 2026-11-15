import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  Sparkles, 
  RotateCw, 
  ZoomIn, 
  Type, 
  Phone, 
  ShoppingBag, 
  Check, 
  Sliders, 
  Eye, 
  Layers,
  Heart
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

const TEMPLATES = [
  { id: 'mug', name: 'Custom Magic Mug', price: 399, baseImg: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80', shape: 'cylinder' },
  { id: 'lamp', name: '3D Heart LED Lamp', price: 899, baseImg: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=600&q=80', shape: 'heart' },
  { id: 'tshirt', name: 'Bio-Washed T-Shirt', price: 499, baseImg: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80', shape: 'square' },
  { id: 'stone', name: 'Natural Rock Slate', price: 649, baseImg: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80', shape: 'rock' },
  { id: 'frame', name: 'Royal Photo Frame', price: 799, baseImg: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80', shape: 'frame' },
  { id: 'pillow', name: 'Magic Sequin Pillow', price: 549, baseImg: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80', shape: 'square' }
];

const FONTS = [
  { id: 'Dancing Script', name: 'Romantic Cursive', style: 'font-script' },
  { id: 'Cinzel', name: 'Royal Gold Serif', style: 'font-luxury' },
  { id: 'Playfair Display', name: 'Classic Editorial', style: 'font-editorial' },
  { id: 'Outfit', name: 'Clean Modern', style: 'font-sans' }
];

const TEXT_COLORS = [
  { hex: '#F5C563', name: 'Champagne Gold' },
  { hex: '#FFFFFF', name: 'Pure White' },
  { hex: '#F43F5E', name: 'Rose Red' },
  { hex: '#38BDF8', name: 'Ice Cyan' }
];

export default function LiveCustomizerModal({ isOpen, onClose, initialProduct = 'mug', onAddToCart }) {
  if (!isOpen) return null;

  const [selectedProduct, setSelectedProduct] = useState(
    TEMPLATES.find(t => t.id === initialProduct) || TEMPLATES[0]
  );

  // Customization state
  const [userPhoto, setUserPhoto] = useState('/banner.jpg');
  const [customHeading, setCustomHeading] = useState('Turn Memories Into Gifts');
  const [customSubtext, setCustomSubtext] = useState('Creative Printing Studio');
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [selectedColor, setSelectedColor] = useState(TEXT_COLORS[0].hex);
  const [photoZoom, setPhotoZoom] = useState(100);
  const [photoRotation, setPhotoRotation] = useState(0);

  // Handle local image file upload
  const handleImageUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // WhatsApp 1-tap checkout message generator
  const handleWhatsAppOrder = () => {
    const message = `*NEW CUSTOMIZED ORDER INQUIRY* 🎁
━━━━━━━━━━━━━━━━━━━━
*Product:* ${selectedProduct.name}
*Price:* ₹${selectedProduct.price}
*Custom Title:* ${customHeading}
*Custom Subtext/Names:* ${customSubtext}
*Selected Font:* ${selectedFont.name}
━━━━━━━━━━━━━━━━━━━━
Hi Creative Printing Studio, I have configured this custom gift design on your website. Please confirm my order!`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/91${CLIENT_CONTACT.phone1}?text=${encoded}`, '_blank');
  };

  // Add to cart handler
  const handleAddCustomToCart = () => {
    const item = {
      id: `custom-${Date.now()}`,
      name: selectedProduct.name,
      price: selectedProduct.price,
      image: userPhoto,
      customHeading,
      customSubtext,
      font: selectedFont.id,
      textColor: selectedColor,
      category: selectedProduct.id,
      quantity: 1,
      isCustomized: true
    };
    onAddToCart(item);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xl overflow-y-auto">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl rounded-3xl bg-[#090D15] border border-[#E5A93C]/40 shadow-2xl shadow-black overflow-hidden my-auto">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#0E1422]/90">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#E5A93C] to-[#B47818] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-black" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-luxury">
                3D Live Product <span className="gold-gradient-text">Customizer</span>
              </h3>
              <p className="text-xs text-slate-400">
                Upload photo, choose fonts, and preview your gift in real-time.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Split Screen (Preview Left, Controls Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[80vh] overflow-y-auto">
          
          {/* LEFT COLUMN: REALISTIC LIVE MOCKUP PREVIEW */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-gradient-to-b from-[#0D121F] to-[#080B12] flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10 relative">
            
            <div className="w-full flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F5C563] flex items-center space-x-1.5">
                <Eye className="w-3.5 h-3.5" />
                <span>Live Rendering Preview</span>
              </span>
              <span className="text-xs text-slate-400 font-mono">
                ₹{selectedProduct.price} Only
              </span>
            </div>

            {/* Mockup Canvas Frame */}
            <div className="relative w-full aspect-square max-w-sm rounded-2xl bg-gradient-to-br from-[#151D2F] via-[#0E131E] to-[#0A0D15] border border-white/10 p-4 shadow-2xl flex items-center justify-center overflow-hidden">
              
              {/* Product Mockup Container */}
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                
                {/* Visualizer Frame */}
                <div className={`relative overflow-hidden transition-all duration-300 shadow-2xl ${
                  selectedProduct.id === 'mug' ? 'w-48 h-60 rounded-xl bg-slate-900 border-2 border-white/20' :
                  selectedProduct.id === 'lamp' ? 'w-52 h-56 rounded-3xl bg-amber-950/20 border-2 border-amber-400/40' :
                  selectedProduct.id === 'tshirt' ? 'w-56 h-64 rounded-2xl bg-slate-900 border border-white/10' :
                  selectedProduct.id === 'stone' ? 'w-56 h-48 rounded-xl border-4 border-dashed border-slate-600' :
                  'w-52 h-60 rounded-xl border-8 border-amber-900/60'
                }`}>
                  
                  {/* Customer Uploaded Photo with Zoom and Rotation */}
                  <img
                    src={userPhoto}
                    alt="Custom design preview"
                    className="w-full h-full object-cover transition-transform duration-200"
                    style={{
                      transform: `scale(${photoZoom / 100}) rotate(${photoRotation}deg)`
                    }}
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80";
                    }}
                  />

                  {/* Dynamic Custom Text Overlay */}
                  <div className="absolute inset-x-0 bottom-3 p-2 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-center">
                    <p 
                      className={`text-base font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-tight ${selectedFont.style}`}
                      style={{ color: selectedColor }}
                    >
                      {customHeading || "Your Custom Heading"}
                    </p>
                    {customSubtext && (
                      <p 
                        className="text-[11px] font-medium tracking-wider uppercase mt-0.5 opacity-90 drop-shadow"
                        style={{ color: selectedColor }}
                      >
                        {customSubtext}
                      </p>
                    )}
                  </div>

                  {/* Gloss & Ambient Light Flare */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                </div>

                {/* Subtext info */}
                <p className="text-[11px] text-slate-400 mt-3 font-medium">
                  {selectedProduct.name} • Ultra-HD Sublimation Print
                </p>
              </div>

            </div>

            {/* Transform quick controls */}
            <div className="flex items-center space-x-4 mt-4 text-xs text-slate-300">
              <button
                onClick={() => setPhotoRotation(prev => (prev + 90) % 360)}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5 text-[#E5A93C]" />
                <span>Rotate 90°</span>
              </button>

              <div className="flex items-center space-x-2">
                <ZoomIn className="w-3.5 h-3.5 text-[#E5A93C]" />
                <span>Zoom:</span>
                <input
                  type="range"
                  min="80"
                  max="160"
                  value={photoZoom}
                  onChange={(e) => setPhotoZoom(Number(e.target.value))}
                  className="w-24 accent-[#E5A93C] cursor-pointer"
                />
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: CUSTOMIZATION CONTROLS */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-6 bg-[#090D15]">
            
            {/* Step 1: Select Product Template */}
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                1. Select Gift Template
              </label>
              <div className="grid grid-cols-3 gap-2">
                {TEMPLATES.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedProduct(t)}
                    className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                      selectedProduct.id === t.id
                        ? 'bg-[#E5A93C]/10 border-[#E5A93C] text-white shadow-md shadow-[#E5A93C]/10'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <div className="font-semibold text-xs truncate">{t.name}</div>
                    <div className="text-[11px] text-[#F5C563] font-mono mt-0.5">₹{t.price}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Upload Your Photo */}
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                2. Upload Your High-Res Photo
              </label>
              <label className="relative flex flex-col items-center justify-center p-4 border-2 border-dashed border-[#E5A93C]/40 hover:border-[#E5A93C] rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] transition-all cursor-pointer group">
                <Upload className="w-6 h-6 text-[#E5A93C] group-hover:scale-110 transition-transform mb-1.5" />
                <span className="text-xs font-bold text-white">Click or Drag to Upload Photo</span>
                <span className="text-[10px] text-slate-400 mt-0.5">Supports JPG, PNG, WEBP (Max 15MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Step 3: Custom Inscription / Text */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                3. Custom Inscription & Names
              </label>
              <input
                type="text"
                value={customHeading}
                onChange={(e) => setCustomHeading(e.target.value)}
                placeholder="e.g. Together Forever, Little Angel"
                maxLength={35}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#E5A93C] focus:outline-none"
              />
              <input
                type="text"
                value={customSubtext}
                onChange={(e) => setCustomSubtext(e.target.value)}
                placeholder="e.g. Aman & Neha • 14.02.2026"
                maxLength={40}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-[#E5A93C] focus:outline-none"
              />
            </div>

            {/* Step 4: Font Selection */}
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                4. Select Typography Font
              </label>
              <div className="grid grid-cols-2 gap-2">
                {FONTS.map(f => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFont(f)}
                    className={`px-3 py-2 rounded-xl text-left border text-xs transition-all cursor-pointer ${
                      selectedFont.id === f.id
                        ? 'bg-[#E5A93C]/10 border-[#E5A93C] text-[#F5C563]'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className={`${f.style} text-sm block font-bold`}>{f.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 5: Dual Checkout Actions */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-sm tracking-wide shadow-lg shadow-emerald-950/40 flex items-center justify-center space-x-2 cursor-pointer transition-all active:scale-[0.98]"
              >
                <Phone className="w-4 h-4" />
                <span>1-Tap Order via WhatsApp (+91 {CLIENT_CONTACT.phone1})</span>
              </button>

              <button
                onClick={handleAddCustomToCart}
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#E5A93C] via-[#F5C563] to-[#D48817] text-black font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-[#E5A93C]/20 hover:brightness-110 flex items-center justify-center space-x-2 cursor-pointer transition-all active:scale-[0.98]"
              >
                <ShoppingBag className="w-4 h-4 fill-black/30" />
                <span>Add Customized Design to Cart (₹{selectedProduct.price})</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

