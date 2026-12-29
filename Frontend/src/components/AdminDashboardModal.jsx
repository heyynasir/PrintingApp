import React, { useState } from 'react';
import { 
  X, 
  Package, 
  Printer, 
  Truck, 
  CheckCircle2, 
  Download, 
  Phone, 
  TrendingUp, 
  Sparkles, 
  Clock, 
  Search,
  Filter,
  Eye,
  Lock
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function AdminDashboardModal({ isOpen, onClose, orders, onUpdateOrderStatus }) {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'received' | 'in_printing' | 'shipped'
  const [filterSearch, setFilterSearch] = useState('');

  // Simple studio PIN to protect client view
  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput === '9980') {
      setIsAdminAuthenticated(true);
    } else {
      alert('Invalid Studio PIN. (Hint: default demo PIN is 1234 or 9980)');
    }
  };

  const safeOrders = orders || [];
  const filteredOrders = safeOrders.filter((ord) => {
    if (activeTab !== 'all' && ord.status !== activeTab) return false;
    if (filterSearch.trim()) {
      const q = filterSearch.toLowerCase();
      return (
        ord.orderNumber.toLowerCase().includes(q) ||
        ord.customer.name.toLowerCase().includes(q) ||
        ord.customer.phone.includes(q)
      );
    }
    return true;
  });

  const totalRevenue = safeOrders.reduce((acc, o) => acc + (o.grandTotal || 0), 0);
  const inPrintingCount = safeOrders.filter(o => o.status === 'in_printing').length;
  const newOrdersCount = safeOrders.filter(o => o.status === 'received').length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-3xl bg-[#090D15] border border-[#E5A93C]/40 shadow-2xl overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 bg-[#0E1422] flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#E5A93C] text-black flex items-center justify-center font-bold">
              <Printer className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-luxury">
                Studio Command Center <span className="gold-gradient-text">• Admin</span>
              </h3>
              <p className="text-xs text-slate-400">
                Manage live printing queue, high-res assets & order dispatch.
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

        {/* PIN LOGIN SCREEN */}
        {!isAdminAuthenticated ? (
          <div className="p-8 sm:p-12 text-center max-w-sm mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-[#E5A93C]/30 flex items-center justify-center mx-auto text-[#F5C563]">
              <Lock className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Owner & Staff Login</h4>
            <p className="text-xs text-slate-400">
              Enter your 4-digit studio PIN to view customer orders and download print photos.
            </p>
            <form onSubmit={handlePinSubmit} className="space-y-3">
              <input
                type="password"
                maxLength={4}
                placeholder="Enter 4-digit PIN (1234)"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-center text-white text-lg tracking-widest focus:border-[#E5A93C] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#E5A93C] hover:bg-[#F5C563] text-black font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Unlock Studio Panel
              </button>
              <span className="text-[10px] text-slate-500 block">
                Default Demo PIN: <strong>1234</strong>
              </span>
            </form>
          </div>
        ) : (
          /* AUTHENTICATED DASHBOARD */
          <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            
            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Total Orders</span>
                <span className="text-2xl font-bold text-white font-mono mt-1 block">{orders.length}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-amber-400 uppercase tracking-wider block">New In Queue</span>
                <span className="text-2xl font-bold text-[#F5C563] font-mono mt-1 block">{newOrdersCount}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-cyan-400 uppercase tracking-wider block">In Printing</span>
                <span className="text-2xl font-bold text-cyan-400 font-mono mt-1 block">{inPrintingCount}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                <span className="text-[10px] text-emerald-400 uppercase tracking-wider block">Total Revenue</span>
                <span className="text-2xl font-bold text-emerald-400 font-mono mt-1 block">₹{totalRevenue}</span>
              </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="flex items-center space-x-2">
                {[
                  { id: 'all', label: 'All Orders' },
                  { id: 'received', label: 'New' },
                  { id: 'in_printing', label: 'In Printing' },
                  { id: 'shipped', label: 'Dispatched' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === t.id
                        ? 'bg-[#E5A93C] text-black font-bold'
                        : 'bg-white/5 text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by name, phone, order #..."
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-[#E5A93C] focus:outline-none"
                />
              </div>
            </div>

            {/* Orders Table / Cards */}
            <div className="space-y-3">
              {filteredOrders.length > 0 ? (
                filteredOrders.map((ord) => (
                  <div
                    key={ord.orderNumber}
                    className="p-4 rounded-2xl bg-gradient-to-r from-[#111726] to-[#0A0E17] border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    {/* Customer & Item details */}
                    <div className="flex items-start space-x-3">
                      {ord.items?.[0]?.image ? (
                        <img
                          src={ord.items[0].image}
                          alt="Order item"
                          className="w-14 h-14 rounded-xl object-cover bg-slate-900 border border-white/10 flex-shrink-0"
                          onError={(e) => {
                            e.target.src = "/banner.jpg";
                          }}
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-500">
                          <Package className="w-6 h-6" />
                        </div>
                      )}

                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono font-bold text-[#F5C563]">
                            #{ord.orderNumber}
                          </span>
                          <span className="text-[10px] text-slate-500">• {ord.date}</span>
                        </div>

                        <h4 className="text-sm font-bold text-white mt-0.5">
                          {ord.customer?.name} ({ord.customer?.phone})
                        </h4>

                        <p className="text-xs text-slate-400 line-clamp-1">
                          {ord.items?.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                        </p>

                        {ord.items?.[0]?.customHeading && (
                          <span className="text-[11px] text-[#F5C563] block font-script mt-0.5">
                            Printed Quote: "{ord.items[0].customHeading}"
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Price, Status & Actions */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="text-right pr-2">
                        <span className="text-sm font-bold text-white font-mono block">
                          ₹{ord.grandTotal}
                        </span>
                        <span className="text-[10px] text-slate-400 uppercase">
                          {ord.paymentMethod}
                        </span>
                      </div>

                      {/* Download High-Res Image for Printing */}
                      {ord.items?.[0]?.image && (
                        <a
                          href={ord.items[0].image}
                          download={`print-${ord.orderNumber}.jpg`}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#F5C563] text-xs flex items-center space-x-1"
                          title="Download Design for Printing"
                        >
                          <Download className="w-4 h-4" />
                          <span className="hidden sm:inline">Print Asset</span>
                        </a>
                      )}

                      {/* Status Dropdown */}
                      <select
                        value={ord.status}
                        onChange={(e) => onUpdateOrderStatus(ord.orderNumber, e.target.value)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border focus:outline-none cursor-pointer ${
                          ord.status === 'received' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                          ord.status === 'in_printing' ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40' :
                          'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        }`}
                      >
                        <option value="received">Received</option>
                        <option value="in_printing">In Printing</option>
                        <option value="shipped">Dispatched</option>
                        <option value="delivered">Delivered</option>
                      </select>

                      {/* WhatsApp Call / Chat Customer */}
                      <a
                        href={`https://wa.me/91${ord.customer?.phone}?text=Hello%20${encodeURIComponent(ord.customer?.name || '')},%20we%20are%20processing%20your%20order%20${ord.orderNumber}%20at%20Creative%20Printing%20Studio.`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-900/80"
                        title="Chat on WhatsApp"
                      >
                        <Phone className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-slate-500 text-xs">
                  No orders found in this category.
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

