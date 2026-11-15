import React, { useState } from 'react';
import { 
  X, 
  Search, 
  Package, 
  CheckCircle2, 
  Clock, 
  Printer, 
  Truck, 
  MapPin, 
  Phone, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

const DEMO_ORDERS = {
  '9980761940': {
    orderNumber: 'CPS-2026-8492',
    customerName: 'Rahul Verma',
    item: 'Custom Couple Magic Reveal Mug',
    date: '14 Nov 2026',
    statusStep: 3, // 1: Placed, 2: Design Verified, 3: In Printing, 4: Shipped, 5: Delivered
    steps: [
      { title: 'Order Received', desc: 'Order details and custom photo registered', time: '14 Nov, 10:15 AM', done: true },
      { title: 'Design & HD Layout Verified', desc: 'Photo resolution approved for thermal sublimation', time: '14 Nov, 01:30 PM', done: true },
      { title: 'In Printing Studio', desc: 'Laser sublimation print running on high-grade ceramic', time: '14 Nov, 03:45 PM', done: true },
      { title: 'Quality Check & Packing', desc: 'Luxury satin gift wrap & tamper-proof boxing', time: 'Expected Today', done: false },
      { title: 'Out for Delivery', desc: 'Express courier dispatched with live tracking', time: 'Expected 16 Nov', done: false }
    ]
  }
};

export default function OrderTrackingModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [searchQuery, setSearchQuery] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(DEMO_ORDERS['9980761940']);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearched(true);
    const cleaned = searchQuery.trim().replace(/\D/g, '');
    if (DEMO_ORDERS[cleaned] || searchQuery.toUpperCase().includes('CPS')) {
      setTrackedOrder(DEMO_ORDERS['9980761940']);
    } else if (searchQuery.trim().length >= 10) {
      // Create a mock live active order for any 10-digit number entered by user
      setTrackedOrder({
        orderNumber: `CPS-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: 'Valued Customer',
        item: 'Custom 3D Personalized Gift',
        date: 'Today',
        statusStep: 2,
        steps: [
          { title: 'Order Received', desc: 'Order placed & custom photos received', time: 'Today, 11:00 AM', done: true },
          { title: 'Design Verified', desc: 'Photo resolution verified by design specialist', time: 'Today, 01:20 PM', done: true },
          { title: 'In Printing Studio', desc: 'Printing queued on sublimation machine', time: 'Queued', done: false },
          { title: 'Packed in Luxury Gift Box', desc: 'Safety packaging & quality inspection', time: 'Tomorrow', done: false },
          { title: 'Delivered', desc: 'Handed over to customer', time: '2-3 Days', done: false }
        ]
      });
    } else {
      setTrackedOrder(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#090D15] border border-[#E5A93C]/40 shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-[#0E1422] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5A93C]/10 border border-[#E5A93C]/30 flex items-center justify-center text-[#E5A93C]">
              <Package className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-luxury">
                Track Your <span className="gold-gradient-text">Personalized Gift</span>
              </h3>
              <p className="text-xs text-slate-400">
                Enter your phone number or Order ID to see real-time studio printing progress.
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

        {/* Search Bar */}
        <div className="p-6 bg-[#080B12] border-b border-white/5">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Enter 10-digit Phone or Order # (e.g. 9980761940)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-500 focus:border-[#E5A93C] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#E5A93C] hover:bg-[#F5C563] text-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-amber-500/20"
            >
              Track Now
            </button>
          </form>
          <span className="text-[11px] text-slate-400 mt-2 block">
            💡 Quick Demo: Click "Track Now" or type 9980761940 to see live order preview.
          </span>
        </div>

        {/* Order Result Timeline */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
          {trackedOrder ? (
            <div>
              {/* Order Meta Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#141B2B] to-[#0E131E] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#F5C563] font-bold">
                    Order Reference #{trackedOrder.orderNumber}
                  </span>
                  <h4 className="text-sm font-bold text-white mt-0.5">
                    {trackedOrder.item}
                  </h4>
                  <p className="text-xs text-slate-400">
                    Recipient: <span className="text-slate-200">{trackedOrder.customerName}</span> • Placed: {trackedOrder.date}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                    Live In Studio
                  </span>
                </div>
              </div>

              {/* Progress Stepper Timeline */}
              <div className="space-y-6 relative pl-6 before:content-[''] before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
                {trackedOrder.steps.map((step, idx) => (
                  <div key={idx} className="relative flex items-start space-x-3">
                    {/* Step Icon Indicator */}
                    <div className={`absolute -left-6 w-5 h-5 rounded-full flex items-center justify-center border-2 ${
                      step.done 
                        ? 'bg-[#E5A93C] border-[#E5A93C] text-black shadow-md shadow-amber-500/30' 
                        : 'bg-[#090D15] border-slate-700 text-slate-600'
                    }`}>
                      {step.done ? (
                        <CheckCircle2 className="w-3.5 h-3.5 fill-black text-[#E5A93C]" />
                      ) : (
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                      )}
                    </div>

                    {/* Step Text Info */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${step.done ? 'text-white' : 'text-slate-500'}`}>
                          {step.title}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {step.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp Help Callout */}
              <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-slate-400">Need to modify address or photo?</span>
                <a
                  href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello!%20I%20am%20inquiring%20about%20my%20order%20${trackedOrder.orderNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 font-semibold text-xs flex items-center space-x-1.5 hover:bg-emerald-900/80 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Chat with Printing Team</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center space-y-2">
              <Package className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-xs font-semibold text-slate-300">No matching orders found.</p>
              <p className="text-[11px] text-slate-500">
                Please double check the phone number or WhatsApp us at +91 {CLIENT_CONTACT.phone1} for assistance.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

