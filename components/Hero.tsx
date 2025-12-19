import React from 'react';
import GutachtenImg from '../Bilder/Gutachten_Mannheim.png';
import { ShieldCheck, ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header id="hero" className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 overflow-hidden">
      {/* Background Image with Parallax feel (fixed) */}
      <div className="absolute inset-0 z-0">
        {/* Local Car Image */}
        <img 
          src={GutachtenImg}
          alt="KFZ Gutachten Mannheim" 
          className="w-full h-full object-cover opacity-50"
        />
        {/* Heavy gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111]/60 via-[#111]/30 to-[#0c0c0c]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#111]/70 via-transparent to-[#111]/60"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full pt-16 sm:pt-20 -mt-24 sm:-mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8 fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-[#111]/50 backdrop-blur-md text-[9px] sm:text-[10px] uppercase tracking-widest font-medium text-slate-300 mb-6 sm:mb-8">
              Zertifizierte KFZ-Sachverständige
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-medium tracking-tight text-white mb-6 sm:mb-8 leading-[0.95] brand-font">
              Ihr Partner für <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500">rechtssichere KFZ-Gutachten.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-light leading-relaxed border-l border-white/20 pl-4 sm:pl-6 mb-8 sm:mb-10">
              Unabhängig, schnell und direkt bei Ihnen vor Ort – damit Sie zu 100% zu Ihrem Recht kommen.
            </p>

            {/* Experience Card - Mobile Only (before buttons) */}
            <div className="lg:hidden flex justify-center mb-8">
              <div className="group relative z-10 p-6 bg-[#0a0a0f]/90 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-sm overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-[#0f0f14]">
                {/* Subtle top shine line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></div>
                      <span className="text-[10px] text-slate-500 uppercase tracking-[0.15em] font-medium">Aktiv seit 2013</span>
                    </div>
                    <ShieldCheck className="text-emerald-400" width={18} />
                  </div>
                  
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-5xl font-light text-white brand-font tracking-tighter">12</span>
                    <span className="text-2xl font-light text-white/50">+</span>
                    <span className="text-lg text-slate-500 ml-1">Jahre</span>
                  </div>
                  
                  <div className="text-sm text-slate-500 font-light">Erfahrung & Expertise</div>
                  
                  {/* Progress bar - 100% green */}
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex justify-between text-[10px] text-slate-500 mb-2 uppercase tracking-[0.15em]">
                      <span>Vertrauen</span>
                      <span className="text-emerald-400">Exzellent</span>
                    </div>
                    <div className="h-1.5 bg-[#14141a] rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a
                href="#kontakt"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('kontakt');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-medium rounded-sm hover:bg-slate-200 transition-all flex items-center gap-3 group text-sm tracking-wide w-full sm:w-auto justify-center"
              >
                Jetzt kontaktieren
                <ArrowRight className="group-hover:translate-x-1 transition-transform" width={16} />
              </a>
              <a
                href="#unsere-expertise"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('unsere-expertise');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 sm:px-8 py-3 sm:py-4 border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm font-medium rounded-sm transition-colors text-sm tracking-wide w-full sm:w-auto justify-center text-center"
              >
                Unsere Expertise
              </a>
            </div>
          </div>

          {/* Hero Stats & Visual Right - Desktop Only */}
          <div className="hidden lg:flex lg:col-span-4 relative flex-col gap-4 lg:items-end pb-12 fade-in-up" style={{ animationDelay: '0.2s' }}>

            {/* Experience Card */}
            <div className="group relative z-10 p-6 bg-[#0a0a0f]/90 backdrop-blur-xl border border-white/10 rounded-2xl w-full max-w-xs overflow-hidden transition-all duration-500 hover:border-white/20 hover:bg-[#0f0f14]">
              {/* Subtle top shine line */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              
              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></div>
                    <span className="text-[10px] text-slate-500 uppercase tracking-[0.15em] font-medium">Aktiv seit 2013</span>
                  </div>
                  <ShieldCheck className="text-emerald-400" width={18} />
                </div>
                
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-5xl font-light text-white brand-font tracking-tighter">12</span>
                  <span className="text-2xl font-light text-white/50">+</span>
                  <span className="text-lg text-slate-500 ml-1">Jahre</span>
                </div>
                
                <div className="text-sm text-slate-500 font-light">Erfahrung & Expertise</div>
                
                {/* Progress bar - 100% green */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex justify-between text-[10px] text-slate-500 mb-2 uppercase tracking-[0.15em]">
                    <span>Vertrauen</span>
                    <span className="text-emerald-400">Exzellent</span>
                  </div>
                  <div className="h-1.5 bg-[#14141a] rounded-full overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Down Arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <a href="#intro" className="animate-bounce text-white/60 hover:text-white transition-colors">
          <ChevronDown size={32} strokeWidth={1.5} />
        </a>
      </div>

      {/* Gradient Transition to Next Section - Soft & Smooth */}
      <div className="absolute bottom-0 left-0 right-0 h-72 bg-gradient-to-b from-transparent via-transparent via-30% to-[#0c0c0c] z-10 pointer-events-none"></div>
    </header>
  );
};

export default Hero;