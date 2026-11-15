import React from 'react';
import { 
  Sparkles, 
  ShoppingBag, 
  Phone, 
  Package, 
  Home 
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function FloatingActionBar({ 
  cartCount, 
  onOpenCart, 
  onOpenCustomizer, 
  onOpenTracking 
}) {
  return (
    <div className="md:hidden fixed bottom-3 inset-x-3 z-40">
      <div className="bg-[#090D15]/95 backdrop-blur-xl border border-[#E5A93C]/40 rounded-2xl p-2 px-3 shadow-2xl shadow-black flex items-center justify-between">
        
        {/* WhatsApp Fast Connect */}
        <a
          href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello%20Creative%20Printing%20Studio!%20I%20have%20a%20question.`}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center p-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[9px] font-semibold mt-0.5">WhatsApp</span>
        </a>

        {/* Track Order */}
        <button
          onClick={onOpenTracking}
          className="flex flex-col items-center justify-center p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <Package className="w-5 h-5" />
          <span className="text-[9px] font-semibold mt-0.5">Track</span>
        </button>

        {/* Center Live Customizer Gold Button */}
        <button
          onClick={() => onOpenCustomizer('mug')}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-lg shadow-amber-500/30 cursor-pointer active:scale-95 transition-transform"
        >
          <Sparkles className="w-3.5 h-3.5 fill-black/30" />
          <span>Customize</span>
        </button>

        {/* Cart Drawer Trigger */}
        <button
          onClick={onOpenCart}
          className="relative flex flex-col items-center justify-center p-1.5 text-slate-300 hover:text-[#E5A93C] transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[9px] font-semibold mt-0.5">Cart</span>
          {cartCount > 0 && (
            <span className="absolute 0 top-0.5 right-1 w-4 h-4 rounded-full bg-[#E5A93C] text-black text-[9px] font-extrabold flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>

      </div>
    </div>
  );
}

