import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Phone, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Gift,
  CreditCard
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem,
  onClearCart,
  onOpenCheckout 
}) {
  if (!isOpen) return null;

  const [includeGiftWrap, setIncludeGiftWrap] = useState(true);

  // Price calculations
  const itemsSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const giftWrapCost = includeGiftWrap ? 49 : 0;
  const deliveryCost = itemsSubtotal > 499 ? 0 : 50;
  const grandTotal = itemsSubtotal + giftWrapCost + deliveryCost;

  // WhatsApp 1-Tap Checkout Action
  const handleWhatsAppCheckout = () => {
    let orderDetails = `*ORDER PLACED VIA CREATIVE PRINTING STUDIO WEBSITE* 🎁\n`;
    orderDetails += `━━━━━━━━━━━━━━━━━━━━\n`;
    orderDetails += `*ITEMS ORDERED:*\n`;

    cartItems.forEach((item, idx) => {
      orderDetails += `${idx + 1}. *${item.name}* x${item.quantity} = ₹${item.price * item.quantity}\n`;
      if (item.isCustomized) {
        orderDetails += `   - Custom Text: "${item.customHeading || ''}" / "${item.customSubtext || ''}"\n`;
        orderDetails += `   - Font: ${item.font || 'Standard'}\n`;
      }
    });

    orderDetails += `━━━━━━━━━━━━━━━━━━━━\n`;
    if (includeGiftWrap) orderDetails += `*Luxury Gift Wrap:* Included (₹49)\n`;
    orderDetails += `*Delivery:* ${deliveryCost === 0 ? 'FREE' : '₹50'}\n`;
    orderDetails += `*GRAND TOTAL:* ₹${grandTotal}\n`;
    orderDetails += `━━━━━━━━━━━━━━━━━━━━\n`;
    orderDetails += `Hi Creative Printing Studio, I want to confirm this order. Please share customization & payment steps.`;

    const encoded = encodeURIComponent(orderDetails);
    window.open(`https://wa.me/91${CLIENT_CONTACT.phone1}?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#090D15] border-l border-[#E5A93C]/30 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0E1422]">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/30 flex items-center justify-center text-[#E5A93C]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <h2 className="text-base font-bold text-white font-luxury">
                Your Luxury <span className="gold-gradient-text">Cart</span>
              </h2>
              <span className="text-xs text-slate-400 font-mono">
                ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} items)
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body Section */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            
            {/* Free Delivery Bar */}
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
              {itemsSubtotal >= 499 ? (
                <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Congratulations! You qualify for Free Express Shipping.</span>
                </div>
              ) : (
                <div className="text-slate-300">
                  Add <span className="text-[#F5C563] font-bold">₹{499 - itemsSubtotal}</span> more for Free Delivery!
                  <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div 
                      className="bg-[#E5A93C] h-full rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((itemsSubtotal / 499) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* List of Cart Items */}
            {cartItems.length > 0 ? (
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div 
                    key={item.id}
                    className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex space-x-3 items-center"
                  >
                    {/* Item Thumbnail */}
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded-lg object-cover bg-slate-900 border border-white/10 flex-shrink-0"
                      onError={(e) => {
                        e.target.src = "/banner.jpg";
                      }}
                    />

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white truncate">
                        {item.name}
                      </h4>
                      {item.isCustomized && (
                        <p className="text-[10px] text-[#F5C563] truncate">
                          Custom: "{item.customHeading || ''}"
                        </p>
                      )}
                      <p className="text-xs font-bold text-white mt-1">
                        ₹{item.price}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2 mt-1.5">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs text-white"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono text-slate-300 px-1">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Delete Item */}
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {/* Luxury Gift Wrap Addon Option */}
                <div 
                  onClick={() => setIncludeGiftWrap(!includeGiftWrap)}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    includeGiftWrap 
                      ? 'bg-amber-500/10 border-[#E5A93C]/40 text-white' 
                      : 'bg-white/[0.02] border-white/5 text-slate-400'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 text-xs">
                    <Gift className={`w-4 h-4 ${includeGiftWrap ? 'text-[#F5C563]' : 'text-slate-500'}`} />
                    <div>
                      <span className="font-semibold block text-slate-200">Luxury Satin Box & Greeting Card</span>
                      <span className="text-[10px] text-slate-400">Gift-ready unboxing experience (+₹49)</span>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={includeGiftWrap}
                    onChange={() => {}}
                    className="accent-[#E5A93C] w-4 h-4 rounded pointer-events-none"
                  />
                </div>

              </div>
            ) : (
              <div className="py-20 text-center space-y-3">
                <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
                <p className="text-slate-300 font-semibold text-sm">Your cart is empty.</p>
                <p className="text-slate-500 text-xs">Explore our 3D customizer to craft your first gift.</p>
              </div>
            )}

          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-[#0E1422] space-y-4">
              
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="text-white font-mono">₹{itemsSubtotal}</span>
                </div>
                {includeGiftWrap && (
                  <div className="flex justify-between">
                    <span>Luxury Gift Wrap</span>
                    <span className="text-[#F5C563] font-mono">₹49</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className={deliveryCost === 0 ? 'text-emerald-400 font-bold' : 'text-white font-mono'}>
                    {deliveryCost === 0 ? 'FREE' : `₹${deliveryCost}`}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-white/10 text-sm font-bold text-white">
                  <span>Grand Total</span>
                  <span className="gold-gradient-text text-base font-extrabold">₹{grandTotal}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                {/* Instant Online & UPI Checkout Modal Trigger */}
                <button
                  onClick={() => {
                    onClose();
                    onOpenCheckout({
                      grandTotal,
                      includeGiftWrap,
                      deliveryCost
                    });
                  }}
                  className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#E5A93C] via-[#F5C563] to-[#D48817] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/25 cursor-pointer hover:brightness-110 active:scale-98 transition-all"
                >
                  <CreditCard className="w-4 h-4 fill-black/20" />
                  <span>Proceed to UPI & Fast Checkout</span>
                </button>

                {/* Direct 1-Tap WhatsApp Backup Checkout */}
                <button
                  onClick={handleWhatsAppCheckout}
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-950/80 hover:bg-emerald-900/80 border border-emerald-500/40 text-emerald-400 font-semibold text-xs flex items-center justify-center space-x-2 cursor-pointer transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Or Order via WhatsApp (+91 {CLIENT_CONTACT.phone1})</span>
                </button>

                <div className="flex items-center justify-center space-x-2 text-[10px] text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>100% Secure Checkout • Direct Confirmation</span>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
