import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Phone, 
  ShieldCheck, 
  QrCode, 
  Truck, 
  ArrowRight, 
  ShoppingBag, 
  Sparkles,
  Download,
  Copy,
  Check
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  cartItems, 
  grandTotal, 
  includeGiftWrap, 
  deliveryCost,
  onOrderSuccess 
}) {
  // Checkout Steps: 'details' -> 'payment' -> 'confirmed'
  const [step, setStep] = useState('details');

  // Customer Form
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    pincode: '',
    city: '',
    notes: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'whatsapp' | 'cod'
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const upiId = 'creativeps@upi'; // Demo studio UPI ID

  const handleDetailsSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert('Please fill in your name, phone number, and delivery address.');
      return;
    }
    setStep('payment');
  };

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);

    const generatedOrderNumber = `CPS-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = {
      orderNumber: generatedOrderNumber,
      customer: formData,
      items: cartItems,
      grandTotal,
      includeGiftWrap,
      deliveryCost,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'verified',
      status: 'received',
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    // Try posting to local backend API
    try {
      await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            name: formData.name,
            phone: formData.phone,
            shippingAddress: `${formData.address}, ${formData.city} - ${formData.pincode}`
          },
          items: cartItems,
          itemsSubtotal: grandTotal - deliveryCost - (includeGiftWrap ? 49 : 0),
          deliveryCost,
          giftWrapCost: includeGiftWrap ? 49 : 0,
          grandTotal,
          paymentMethod
        })
      });
    } catch (err) {
      // Backend optional/fallback
      console.log('Order saved in local session memory.');
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setConfirmedOrder(newOrder);
      setStep('confirmed');
      onOrderSuccess(newOrder);
    }, 800);
  };

  const copyUpiToClipboard = () => {
    navigator.clipboard?.writeText(upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const handleWhatsAppReceiptShare = () => {
    if (!confirmedOrder) return;
    let text = `*ORDER CONFIRMATION RECEIPT #${confirmedOrder.orderNumber}* 🎁\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*Customer:* ${confirmedOrder.customer.name}\n`;
    text += `*Phone:* ${confirmedOrder.customer.phone}\n`;
    text += `*Address:* ${confirmedOrder.customer.address}, ${confirmedOrder.customer.city} (${confirmedOrder.customer.pincode})\n`;
    text += `*Payment:* ${confirmedOrder.paymentMethod.toUpperCase()}\n`;
    text += `*Grand Total:* ₹${confirmedOrder.grandTotal}\n`;
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `*ITEMS:*\n`;
    confirmedOrder.items.forEach((item, idx) => {
      text += `${idx + 1}. ${item.name} x${item.quantity} (₹${item.price})\n`;
      if (item.isCustomized) {
        text += `   - Custom Text: "${item.customHeading || ''}"\n`;
      }
    });
    text += `━━━━━━━━━━━━━━━━━━━━\n`;
    text += `Hi Creative Printing Studio! I have placed this order on your website. Please start the printing process!`;

    window.open(`https://wa.me/91${CLIENT_CONTACT.phone1}?text=${encodeURIComponent(text)}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#090D15] border border-[#E5A93C]/40 shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-[#0E1422] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/30 flex items-center justify-center text-[#E5A93C]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-luxury">
                {step === 'details' && 'Shipping & Delivery Address'}
                {step === 'payment' && 'Select Secure Payment Mode'}
                {step === 'confirmed' && 'Order Placed Successfully! 🎉'}
              </h3>
              <p className="text-xs text-slate-400">
                {step === 'details' && 'Where should we deliver your handcrafted personalized gifts?'}
                {step === 'payment' && 'Instant UPI QR, Cash on Delivery, or 1-Tap WhatsApp Pay'}
                {step === 'confirmed' && 'Your order has been registered in the printing studio'}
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

        {/* STEP 1: SHIPPING DETAILS FORM */}
        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Phone / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Street Address, Flat / House No., Landmark *
              </label>
              <textarea
                required
                rows={2}
                placeholder="Complete address for doorstep delivery"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  City / Town *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bangalore"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="6-digit pincode"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '') })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">
                Special Printing / Gifting Instructions (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Please wrap with red ribbon, call before delivery"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
              />
            </div>

            {/* Order Total Overview */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs text-slate-400">Total Payable:</span>
                <p className="text-xl font-bold gold-gradient-text font-mono">₹{grandTotal}</p>
              </div>

              <button
                type="submit"
                className="py-3 px-6 rounded-xl bg-gradient-to-r from-[#E5A93C] to-[#C98A24] text-black font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 hover:brightness-110 active:scale-95 transition-all cursor-pointer shadow-lg shadow-amber-500/20"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: PAYMENT METHOD SELECTION */}
        {step === 'payment' && (
          <div className="p-6 sm:p-8 space-y-6">
            
            {/* Payment Method Tabs */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'upi', label: 'Instant UPI QR', icon: QrCode, badge: 'Recommended' },
                { id: 'whatsapp', label: 'WhatsApp Pay', icon: Phone, badge: '1-Tap Fast' },
                { id: 'cod', label: 'Cash on Delivery', icon: Truck, badge: 'Doorstep' }
              ].map((m) => {
                const Icon = m.icon;
                const isSelected = paymentMethod === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#E5A93C]/10 border-[#E5A93C] text-white shadow-md shadow-amber-500/20'
                        : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-[#F5C563]' : 'text-slate-400'}`} />
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white/10 text-[#F5C563]">
                        {m.badge}
                      </span>
                    </div>
                    <span className="text-xs font-bold mt-2 block">{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: UPI DYNAMIC QR */}
            {paymentMethod === 'upi' && (
              <div className="p-5 rounded-2xl bg-[#0D1424] border border-white/10 flex flex-col sm:flex-row items-center gap-6">
                {/* Visual QR Code Box */}
                <div className="p-3 bg-white rounded-2xl shadow-xl flex-shrink-0 flex flex-col items-center">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=upi://pay?pa=${upiId}&pn=CreativePrintingStudio&am=${grandTotal}&cu=INR`}
                    alt="UPI QR Code"
                    className="w-32 h-32"
                  />
                  <span className="text-[10px] text-slate-900 font-bold mt-1">Scan with Any UPI App</span>
                </div>

                <div className="space-y-3 flex-1 text-center sm:text-left">
                  <div>
                    <span className="text-xs text-slate-400 block">UPI ID:</span>
                    <div className="inline-flex items-center space-x-2 mt-1 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                      <span className="text-xs font-mono font-bold text-[#F5C563]">{upiId}</span>
                      <button
                        onClick={copyUpiToClipboard}
                        className="text-slate-400 hover:text-white text-xs"
                        title="Copy UPI ID"
                      >
                        {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    Scan via <strong>GPay, PhonePe, Paytm, or CRED</strong> to pay <strong className="text-[#F5C563]">₹{grandTotal}</strong> directly to Creative Printing Studio.
                  </p>
                </div>
              </div>
            )}

            {/* TAB 2: WHATSAPP DIRECT PAY */}
            {paymentMethod === 'whatsapp' && (
              <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-3">
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold">
                  <Phone className="w-4 h-4" />
                  <span>Direct WhatsApp Payment & Order Confirmation</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our studio printing team will receive your design, verify the high-resolution photo quality, and send you the direct payment confirmation link on your WhatsApp (+91 {formData.phone}).
                </p>
              </div>
            )}

            {/* TAB 3: CASH ON DELIVERY */}
            {paymentMethod === 'cod' && (
              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2">
                <div className="flex items-center space-x-2 text-[#F5C563] text-xs font-bold">
                  <Truck className="w-4 h-4" />
                  <span>Cash on Delivery Eligible</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Pay cash or UPI at your doorstep when the courier delivers your luxury gift box. Our team will verify your phone number via WhatsApp prior to printing.
                </p>
              </div>
            )}

            {/* Action Bar */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep('details')}
                className="text-xs text-slate-400 hover:text-white font-semibold cursor-pointer"
              >
                ← Back to Details
              </button>

              <button
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-emerald-950/50 cursor-pointer disabled:opacity-50 transition-all active:scale-95"
              >
                {isSubmitting ? (
                  <span>Processing Order...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm & Place Order (₹{grandTotal})</span>
                  </>
                )}
              </button>
            </div>

          </div>
        )}

        {/* STEP 3: ORDER CONFIRMED & DIGITAL RECEIPT */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="p-6 sm:p-8 space-y-6 text-center">
            
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 animate-bounce">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#F5C563] font-bold">
                Order Reference #{confirmedOrder.orderNumber}
              </span>
              <h3 className="text-2xl font-bold text-white font-luxury mt-1">
                Thank You, {confirmedOrder.customer.name}!
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
                Your personalized gift has been registered. Our printing specialists will prepare your custom design for thermal sublimation print.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-4 rounded-2xl bg-[#0D1422] border border-white/10 text-left space-y-2 text-xs">
              <div className="flex justify-between text-slate-400 pb-2 border-b border-white/5">
                <span>Delivery Address:</span>
                <span className="text-white font-medium truncate max-w-[220px]">
                  {confirmedOrder.customer.address}, {confirmedOrder.customer.city}
                </span>
              </div>
              <div className="flex justify-between text-slate-400 pb-2 border-b border-white/5">
                <span>Payment Mode:</span>
                <span className="text-emerald-400 font-bold uppercase">
                  {confirmedOrder.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total Amount Paid / Due:</span>
                <span className="text-white font-bold font-mono text-sm">
                  ₹{confirmedOrder.grandTotal}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleWhatsAppReceiptShare}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-emerald-950/50 cursor-pointer transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Send Receipt on Studio WhatsApp (+91 {CLIENT_CONTACT.phone1})</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-3 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

