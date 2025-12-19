import React from 'react';
import { Phone, ArrowRight, Zap } from 'lucide-react';

const CallBanner: React.FC = () => {
  return (
    <section className="py-10 sm:py-16 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c0c] via-[#0f1419] to-[#0c1220]"></div>
      
      {/* Top border line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      {/* Bottom border line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <a 
          href="tel:+4901726175571"
          className="group relative block overflow-hidden rounded-2xl bg-gradient-to-r from-[#0a0a0f] via-[#12121a] to-[#0a0a0f] border border-white/10 hover:border-white/30 transition-all duration-500"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          {/* Glowing orbs */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl group-hover:bg-emerald-500/30 transition-all duration-700"></div>
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-all duration-700"></div>
          
          {/* Top shine line */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          
          {/* Content - Desktop */}
          <div className="relative z-10 hidden md:flex items-center justify-between gap-6 p-8 md:p-10">
            
            {/* Left side */}
            <div className="flex items-center gap-6">
              {/* Animated phone icon */}
              <div className="relative">
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <Phone className="w-8 h-8 text-white" />
                </div>
              </div>
              
              {/* Text content */}
              <div className="text-left">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-400 uppercase tracking-widest">Soforthilfe 24/7</span>
                </div>
                <h3 className="text-2xl font-medium text-white brand-font mb-1">Unfall gehabt? Wir helfen sofort!</h3>
                <p className="text-slate-400 text-sm font-light">Kostenlose Erstberatung – Schnelle Hilfe vor Ort</p>
              </div>
            </div>
            
            {/* Right side - Phone number */}
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Jetzt anrufen</p>
                <p className="text-3xl font-light text-white tracking-wide group-hover:text-emerald-400 transition-colors duration-300">
                  0172 <span className="font-medium">6175571</span>
                </p>
              </div>
              
              {/* Arrow button */}
              <div className="w-14 h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
                <ArrowRight className="w-6 h-6 text-white group-hover:text-black group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
          </div>

          {/* Content - Mobile */}
          <div className="relative z-10 flex md:hidden flex-col items-center text-center gap-4 p-6">
            {/* Phone icon */}
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
            
            {/* Text content */}
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-medium text-emerald-400 uppercase tracking-widest">Soforthilfe 24/7</span>
              </div>
              <h3 className="text-lg font-medium text-white brand-font mb-3">Unfall gehabt? Wir helfen sofort!</h3>
              
              {/* Phone number prominent on mobile */}
              <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 mb-3">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Jetzt anrufen</p>
                <p className="text-2xl font-light text-white tracking-wide">
                  0172 <span className="font-medium text-emerald-400">6175571</span>
                </p>
              </div>
              
              <p className="text-slate-400 text-xs font-light">Kostenlose Erstberatung</p>
            </div>
          </div>
          
          {/* Bottom shine line */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </a>
      </div>
    </section>
  );
};

export default CallBanner;
