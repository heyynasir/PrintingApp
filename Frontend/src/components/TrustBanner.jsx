import React from 'react';
import { 
  Printer, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Heart, 
  Star,
  Clock,
  Award
} from 'lucide-react';
import { TRUST_BADGES } from '../data/products';

export default function TrustBanner() {
  const iconMap = {
    Printer,
    Sparkles,
    Zap,
    ShieldCheck
  };

  return (
    <section id="why-us" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-b border-white/5 bg-[#080C14]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Core Pillars from the Banner Photo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_BADGES.map((badge, idx) => {
            const Icon = iconMap[badge.icon] || Sparkles;

            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-gradient-to-b from-[#0F1626]/80 to-[#0A0E17]/90 border border-white/10 hover:border-[#E5A93C]/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E5A93C]/20 to-[#B47818]/10 border border-[#E5A93C]/30 flex items-center justify-center text-[#F5C563] mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white font-luxury mb-1">
                  {badge.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {badge.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Social Proof & Metrics Strip */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#111827] via-[#1A150A] to-[#111827] border border-[#E5A93C]/30 relative overflow-hidden">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            <div>
              <div className="text-3xl sm:text-4xl font-extrabold gold-gradient-text font-luxury">
                10,000+
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                Custom Gifts Delivered
              </p>
            </div>

            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-luxury flex items-center justify-center space-x-1">
                <span>4.9</span>
                <Star className="w-6 h-6 fill-[#F5C563] text-[#F5C563]" />
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                Verified Customer Rating
              </p>
            </div>

            <div>
              <div className="text-3xl sm:text-4xl font-extrabold gold-gradient-text font-luxury">
                24-48h
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                Lightning Fast Dispatch
              </p>
            </div>

            <div>
              <div className="text-3xl sm:text-4xl font-extrabold text-white font-luxury">
                100%
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
                Satisfaction Guarantee
              </p>
            </div>
          </div>

          {/* Background subtle gold glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#E5A93C]/10 rounded-full blur-3xl pointer-events-none" />
        </div>

        {/* Emotional Tagline Banner from Image */}
        <div className="text-center space-y-2">
          <p className="font-script text-2xl sm:text-3xl text-[#F5C563]">
            "Gift it... Love it... Keep it Forever... 💛"
          </p>
          <p className="text-xs text-slate-400 uppercase tracking-widest font-mono">
            Creative Printing Studio • High-End Precision Printing
          </p>
        </div>

      </div>
    </section>
  );
}

