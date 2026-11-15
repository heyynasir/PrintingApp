import React from 'react';
import { Sparkles, Star, ShoppingBag, Eye } from 'lucide-react';

export default function ProductCard({ product, onCustomize, onAddToCart, onViewDetail }) {
  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="group relative rounded-2xl bg-[#0E1420]/80 border border-white/10 hover:border-[#E5A93C]/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black overflow-hidden flex flex-col justify-between">
      
      {/* Top Image & Badges Container */}
      <div 
        onClick={() => onViewDetail(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900/60 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
          onError={(e) => {
            e.target.src = "/banner.jpg";
          }}
        />

        {/* Ambient Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1420] via-transparent to-black/30 pointer-events-none" />

        {/* Badges: Bestseller / Discount */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1.5">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-lg bg-[#E5A93C] text-black font-extrabold text-[10px] tracking-wider uppercase shadow-md shadow-amber-950/40">
              {product.badge}
            </span>
          )}
          <span className="px-2 py-0.5 rounded-lg bg-emerald-500/90 text-white font-bold text-[10px] tracking-wide w-fit">
            {discountPercent}% OFF
          </span>
        </div>

        {/* Quick View Pill */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-semibold flex items-center space-x-1">
            <Eye className="w-3 h-3 text-[#E5A93C]" />
            <span>Quick View</span>
          </span>
        </div>

        {/* Quick Customize Action Floating Overlay */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCustomize(product.customType || product.id);
            }}
            className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 shadow-lg shadow-black/80 hover:brightness-110 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 fill-black/30" />
            <span>Customize Photo</span>
          </button>
        </div>
      </div>

      {/* Product Details Section */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        
        <div 
          onClick={() => onViewDetail(product)}
          className="cursor-pointer"
        >
          {/* Rating & Reviews */}
          <div className="flex items-center space-x-1.5 mb-1.5">
            <div className="flex items-center text-[#F5C563]">
              <Star className="w-3.5 h-3.5 fill-[#F5C563]" />
              <span className="text-xs font-bold text-white ml-1">{product.rating}</span>
            </div>
            <span className="text-slate-500 text-xs">•</span>
            <span className="text-[11px] text-slate-400">({product.reviewsCount} reviews)</span>
          </div>

          {/* Product Name */}
          <h3 className="text-base font-bold text-white group-hover:text-[#F5C563] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Tagline / Subtitle */}
          <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Price & Add to Cart Action */}
        <div className="pt-3 border-t border-white/5 flex items-center justify-between">
          <div onClick={() => onViewDetail(product)} className="cursor-pointer">
            <div className="flex items-baseline space-x-2">
              <span className="text-lg font-extrabold text-white">
                ₹{product.price}
              </span>
              <span className="text-xs text-slate-500 line-through">
                ₹{product.originalPrice}
              </span>
            </div>
            <span className="text-[10px] text-emerald-400 font-medium block">
              Free Express Delivery
            </span>
          </div>

          <button
            onClick={() => onAddToCart({ ...product, quantity: 1 })}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-[#E5A93C] text-slate-300 hover:text-black transition-all cursor-pointer border border-white/10 hover:border-[#E5A93C]"
            title="Add to Cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
}
