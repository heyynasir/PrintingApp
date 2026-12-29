import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  ShoppingBag, 
  Phone, 
  Star, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  RotateCw,
  Heart
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function ProductDetailModal({ product, isOpen, onClose, onCustomize, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(
    product?.customOptions?.sizes ? product.customOptions.sizes[1] || product.customOptions.sizes[0] : null
  );
  const [selectedColor, setSelectedColor] = useState(
    product?.customOptions?.colors ? product.customOptions.colors[0] : null
  );
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState(null);

  const discountPercent = product?.originalPrice && product?.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setDeliveryResult({
        available: true,
        message: 'Delivery available in 2-3 business days. Cash on delivery eligible.'
      });
    } else {
      setDeliveryResult({
        available: false,
        message: 'Please enter a valid 6-digit Indian pincode.'
      });
    }
  };

  const handleDirectWhatsAppOrder = () => {
    let text = `*PRODUCT INQUIRY / DIRECT ORDER* 🎁\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*Product:* ${product.name}\n`;
    text += `*Price:* ₹${product.price} (Qty: ${quantity})\n`;
    if (selectedSize) text += `*Selected Size:* ${selectedSize}\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `Hello Creative Printing Studio! I want to order this product. Please share customization & payment steps.`;

    window.open(`https://wa.me/91${CLIENT_CONTACT.phone1}?text=${encodeURIComponent(text)}`, '_blank');
  };

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl rounded-3xl bg-[#090D15] border border-[#E5A93C]/40 shadow-2xl overflow-hidden my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
          
          {/* Left: Product Image & Badges */}
          <div className="md:col-span-5 p-6 bg-gradient-to-b from-[#0F1626] to-[#0A0D15] flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
            <div className="space-y-4">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-xl bg-slate-900">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "/banner.jpg";
                  }}
                />
                <div className="absolute top-3 left-3 flex flex-col space-y-1">
                  {product.badge && (
                    <span className="px-2.5 py-1 rounded-lg bg-[#E5A93C] text-black font-extrabold text-[10px] tracking-wider uppercase">
                      {product.badge}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-500 text-white font-bold text-[10px]">
                    {discountPercent}% OFF
                  </span>
                </div>
              </div>

              {/* Trust Callouts */}
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center space-x-2 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span>Ultra-HD Sublimation & UV Printing</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <Truck className="w-4 h-4 text-[#E5A93C] flex-shrink-0" />
                  <span>Dispatches within 24-48 Hours</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300">
                  <ShieldCheck className="w-4 h-4 text-[#E5A93C] flex-shrink-0" />
                  <span>100% Replacement Guarantee if Damaged</span>
                </div>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
              <p className="text-[11px] text-[#F5C563] font-medium">
                Want to see your custom photo on this gift?
              </p>
              <button
                onClick={() => {
                  onClose();
                  onCustomize(product.customType || product.id);
                }}
                className="mt-2 w-full py-2 px-3 rounded-lg bg-[#E5A93C] hover:bg-[#F5C563] text-black font-bold text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Open 3D Photo Customizer</span>
              </button>
            </div>
          </div>

          {/* Right: Product Details & Options */}
          <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
            
            {/* Title & Tagline */}
            <div>
              <div className="flex items-center space-x-2 mb-1.5">
                <div className="flex items-center text-[#F5C563]">
                  <Star className="w-4 h-4 fill-[#F5C563]" />
                  <span className="text-xs font-bold text-white ml-1">{product.rating}</span>
                </div>
                <span className="text-slate-500 text-xs">•</span>
                <span className="text-xs text-slate-400">({product.reviewsCount} customer reviews)</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white font-luxury">
                {product.name}
              </h2>

              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                {product.tagline}
              </p>
            </div>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 flex items-baseline justify-between">
              <div>
                <span className="text-2xl font-extrabold text-white">
                  ₹{product.price}
                </span>
                <span className="text-sm text-slate-500 line-through ml-2">
                  ₹{product.originalPrice}
                </span>
                <span className="text-xs text-emerald-400 ml-2 font-semibold">
                  (Save ₹{product.originalPrice - product.price})
                </span>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                In Stock & Ready
              </span>
            </div>

            {/* Sizes (if applicable) */}
            {product.customOptions?.sizes && (
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                  Select Size
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.customOptions.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#E5A93C] text-black border-[#E5A93C] font-bold shadow-md shadow-amber-500/20'
                          : 'bg-white/5 text-slate-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Key Features List */}
            {product.features && (
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
                  Product Specifications
                </label>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Delivery Pincode Checker */}
            <div className="pt-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Check Delivery Estimate
              </label>
              <form onSubmit={handleCheckPincode} className="flex space-x-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                  className="w-48 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  Check
                </button>
              </form>
              {deliveryResult && (
                <p className={`text-xs mt-2 font-medium ${deliveryResult.available ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {deliveryResult.message}
                </p>
              )}
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center space-x-4">
                <span className="text-xs text-slate-400">Quantity:</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm flex items-center justify-center cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-white font-mono px-2">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm flex items-center justify-center cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {/* Add to Cart */}
                <button
                  onClick={() => {
                    onAddToCart({ ...product, quantity, selectedSize, selectedColor });
                    onClose();
                  }}
                  className="py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 border border-white/15 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#E5A93C]" />
                  <span>Add to Cart (₹{product.price * quantity})</span>
                </button>

                {/* Direct WhatsApp Order */}
                <button
                  onClick={handleDirectWhatsAppOrder}
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-emerald-950/40 transition-all cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Direct WhatsApp Order</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

