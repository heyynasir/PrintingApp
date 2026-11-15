import React from 'react';
import { 
  Shirt, 
  Coffee, 
  Flame, 
  Gift, 
  Image, 
  Key, 
  Layers, 
  Smile, 
  Sun, 
  Award, 
  Wine, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

const CATEGORY_ITEMS = [
  { id: 'tshirts', name: 'T-Shirt Printing', icon: Shirt, badge: 'Popular', desc: 'DTF & Sublimation apparel' },
  { id: 'mugs', name: 'Magic & Coffee Mugs', icon: Coffee, badge: 'Bestseller', desc: 'Heat-reveal thermal ceramic' },
  { id: 'lamps', name: '3D Light Lamps', icon: Sun, badge: 'Romantic', desc: 'Acrylic heart & portrait glow' },
  { id: 'frames', name: 'Photo Frames', icon: Image, badge: 'Classic', desc: 'Teak wood & mosaic collages' },
  { id: 'stone', name: 'Stone Rock Slate', icon: Layers, badge: 'Exclusive', desc: 'Authentic mountain rocks' },
  { id: 'pillows', name: 'Pillow Printing', icon: Smile, badge: 'Velvet', desc: 'Magic sequins & soft cushions' },
  { id: 'bottles', name: 'Bottle Printing', icon: Wine, badge: 'Smart', desc: 'Temperature LCD sippers' },
  { id: 'keychains', name: 'Keychains & Spotify', icon: Key, badge: 'Trendy', desc: 'Metal, heart & acrylic tags' },
  { id: 'plates', name: 'Plates & Caps', icon: Award, badge: 'Custom', desc: 'Ceramic decor & custom hats' },
  { id: 'all', name: 'Personalized Combos', icon: Gift, badge: 'All', desc: 'Gift hampers & memories' }
];

export default function CategoryShowcase({ onSelectCategory, activeCategory }) {
  return (
    <section id="categories" className="py-16 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#F5C563] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Handcrafted With Love</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-luxury">
            Explore Personalized <span className="gold-gradient-text">Categories</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Select any category to browse our handcrafted printing collections or start a live 3D custom design.
          </p>
        </div>

        {/* Categories Grid (Matching exact banner items) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {CATEGORY_ITEMS.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`group relative p-5 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden text-center flex flex-col items-center justify-between ${
                  isSelected 
                    ? 'bg-gradient-to-b from-[#1F273B] to-[#121824] border-2 border-[#E5A93C] shadow-xl shadow-[#E5A93C]/20 scale-[1.02]' 
                    : 'bg-[#0E131E]/80 border border-white/10 hover:border-[#E5A93C]/50 hover:bg-[#131B2A] hover:-translate-y-1'
                }`}
              >
                {/* Background Gold Ambient Bloom on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#E5A93C]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Badge */}
                <div className="w-full flex justify-end">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    isSelected 
                      ? 'bg-[#E5A93C] text-black font-bold' 
                      : 'bg-white/5 text-slate-400 group-hover:text-[#F5C563]'
                  }`}>
                    {cat.badge}
                  </span>
                </div>

                {/* Icon in Luxury Circular Halo */}
                <div className="my-3">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                    isSelected 
                      ? 'bg-gradient-to-br from-[#E5A93C] to-[#B47818] text-black shadow-lg shadow-[#E5A93C]/30' 
                      : 'bg-white/5 text-slate-300 group-hover:bg-[#E5A93C]/20 group-hover:text-[#F5C563] group-hover:scale-110'
                  }`}>
                    <Icon className="w-7 h-7" />
                  </div>
                </div>

                {/* Title & Desc */}
                <div className="mt-1">
                  <h3 className="text-sm font-bold text-white group-hover:text-[#F5C563] transition-colors leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                    {cat.desc}
                  </p>
                </div>

                {/* Bottom link indicator */}
                <div className="mt-3 text-[11px] font-semibold flex items-center space-x-1 text-[#E5A93C] opacity-80 group-hover:opacity-100">
                  <span>Browse Items</span>
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

