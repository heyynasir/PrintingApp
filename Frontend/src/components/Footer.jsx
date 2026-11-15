import React from 'react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Heart, 
  Crown, 
  ShieldCheck, 
  Sparkles,
  ArrowRight,
  Lock
} from 'lucide-react';
import { CLIENT_CONTACT } from '../data/products';

export default function Footer({ onOpenCustomizer, onOpenAdmin }) {
  return (
    <footer className="bg-[#05070B] border-t border-[#E5A93C]/20 text-slate-400 text-xs">
      
      {/* Top Banner with WhatsApp Callout */}
      <div className="bg-gradient-to-r from-[#121824] via-[#1B1408] to-[#121824] py-8 px-4 sm:px-6 lg:px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-luxury">
              Have a bulk corporate order or custom gift idea?
            </h3>
            <p className="text-slate-300 text-sm mt-1">
              Talk directly with our printing specialists for immediate mockups & bulk quotations.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/91${CLIENT_CONTACT.phone1}?text=Hello%20Creative%20Printing%20Studio!%20I%20have%20a%20bulk%20order%20inquiry.`}
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center space-x-2 shadow-lg shadow-emerald-950/40 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp: +91 {CLIENT_CONTACT.phone1}</span>
            </a>

            <a
              href={`tel:+91${CLIENT_CONTACT.phone2}`}
              className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-xs border border-white/10 transition-colors flex items-center space-x-2"
            >
              <Phone className="w-4 h-4 text-[#E5A93C]" />
              <span>Call: +91 {CLIENT_CONTACT.phone2}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#E5A93C] flex items-center justify-center text-black">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <span className="font-luxury text-lg font-bold text-white block">
                Creative Studio
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#E5A93C]">
                Printing & Personalized Gifts
              </span>
            </div>
          </div>

          <p className="text-slate-400 leading-relaxed text-xs">
            "Turn Your Memories into Timeless Gifts. Because Every Gift Tells a Story." 
            High-definition 3D visualization and customized printing crafted with perfection.
          </p>

          <p className="font-script text-lg text-[#F5C563]">
            Gift it... Love it... Keep it Forever...
          </p>
        </div>

        {/* Popular Printing Services */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-luxury">
            Popular Gifts
          </h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#showcase" className="hover:text-[#E5A93C] transition-colors">Couple Magic Heat Mug</a></li>
            <li><a href="#showcase" className="hover:text-[#E5A93C] transition-colors">3D Romantic Heart LED Lamp</a></li>
            <li><a href="#showcase" className="hover:text-[#E5A93C] transition-colors">Bio-Washed Cotton T-Shirts</a></li>
            <li><a href="#showcase" className="hover:text-[#E5A93C] transition-colors">Natural Mountain Rock Slate</a></li>
            <li><a href="#showcase" className="hover:text-[#E5A93C] transition-colors">Royal Teak Photo Frames</a></li>
            <li><a href="#showcase" className="hover:text-[#E5A93C] transition-colors">Magic Reversible Sequin Pillows</a></li>
          </ul>
        </div>

        {/* Quick Tools */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-luxury">
            Studio Tools
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button 
                onClick={onOpenCustomizer}
                className="hover:text-[#E5A93C] transition-colors text-left flex items-center space-x-1 text-amber-300 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-[#E5A93C]" />
                <span>Launch 3D Customizer Tool</span>
              </button>
            </li>
            <li><a href="#categories" className="hover:text-[#E5A93C] transition-colors">Browse All Categories</a></li>
            <li><a href="#why-us" className="hover:text-[#E5A93C] transition-colors">Quality & Print Guarantee</a></li>
            <li><a href="#products" className="hover:text-[#E5A93C] transition-colors">Corporate Gifting Kits</a></li>
            <li>
              <button
                onClick={onOpenAdmin}
                className="text-slate-500 hover:text-[#F5C563] transition-colors flex items-center space-x-1 text-[11px] cursor-pointer"
              >
                <Lock className="w-3 h-3 text-[#E5A93C]" />
                <span>Owner & Staff Admin Portal</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Contact & Studio Timings */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider font-luxury">
            Direct Studio Contact
          </h4>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-start space-x-2">
              <Phone className="w-4 h-4 text-[#E5A93C] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-white font-mono font-bold">+91 {CLIENT_CONTACT.phone1}</p>
                <p className="text-white font-mono font-bold">+91 {CLIENT_CONTACT.phone2}</p>
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Clock className="w-4 h-4 text-[#E5A93C] flex-shrink-0 mt-0.5" />
              <span>{CLIENT_CONTACT.timings}</span>
            </div>

            <div className="flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>100% Satisfaction & Replacement Guarantee</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Strip */}
      <div className="border-t border-white/5 py-6 px-4 text-center text-slate-500 text-[11px] flex flex-col sm:flex-row items-center justify-between max-w-7xl mx-auto">
        <p>© 2026 Creative Printing Studio. All Rights Reserved.</p>
        <p className="mt-2 sm:mt-0 flex items-center space-x-1">
          <span>Crafted with precision & passion</span>
          <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
        </p>
      </div>

    </footer>
  );
}
