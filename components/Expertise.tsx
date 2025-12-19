import React from 'react';
import { Phone, ArrowRight, Zap } from 'lucide-react';

const Expertise: React.FC = () => {
  return (
    <section id="expertise" className="py-24 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="">
          <h2 className="text-3xl md:text-5xl font-medium text-white mb-4 brand-font tracking-tight">Unsere Spezialgebiete</h2>
          <p className="text-slate-400 font-light max-w-md">Vom komplexen Unfallschaden bis zur Bewertung historischer Raritäten. Wir liefern rechtssichere Fakten.</p>
        </div>
        <a href="#contact" className="text-sm text-white border-b border-white pb-1 hover:text-slate-300 hover:border-slate-300 transition-colors">Termin vereinbaren</a>
      </div>

      <div className="grid md:grid-cols-2 h-[600px] w-full group">
        {/* Accident / Tech */}
        <div className="relative overflow-hidden border-r border-white/5 grayscale hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer">
          {/* Abstract/Dark Car Detail Image */}
          <img 
            src="https://images.unsplash.com/photo-1618486958444-121528e1dc4a?q=80&w=2670&auto=format&fit=crop" 
            className="image-hover-zoom hover:opacity-100 transition-opacity duration-700 opacity-60 w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
            alt="Accident Expertise"
          />
          <div className="bg-gradient-to-t from-black via-black/20 to-transparent absolute top-0 right-0 bottom-0 left-0"></div>
          <div className="absolute bottom-0 left-0 p-10 z-10 w-full">
            <div className="text-xs text-emerald-400 font-medium uppercase tracking-[0.2em] mb-2">Schadensregulierung</div>
            <h3 className="text-4xl text-white font-medium brand-font mb-2">Unfallgutachten</h3>
            <p className="text-slate-300 font-light text-sm max-w-sm line-clamp-2">Rechtssichere Schadensfeststellung nach Verkehrsunfällen. Wir sichern Beweise und kalkulieren Nutzungsausfall sowie Wertminderung.</p>
          </div>
        </div>
        
        {/* Valuation / Classic */}
        <div className="relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-in-out cursor-pointer">
          {/* Classic Car Image */}
          <img 
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=2672&auto=format&fit=crop" 
            className="image-hover-zoom hover:opacity-100 transition-opacity duration-700 opacity-60 w-full h-full object-cover absolute top-0 right-0 bottom-0 left-0"
            alt="Valuation Expertise"
          />
          <div className="bg-gradient-to-t from-black via-black/20 to-transparent absolute top-0 right-0 bottom-0 left-0"></div>
          <div className="absolute bottom-0 left-0 p-10 z-10 w-full">
            <div className="text-xs text-indigo-400 font-medium uppercase tracking-[0.2em] mb-2">Classic Data & Wert</div>
            <h3 className="text-4xl text-white font-medium brand-font mb-2">Fahrzeugbewertung</h3>
            <p className="text-slate-300 font-light text-sm max-w-sm line-clamp-2">Detaillierte Wertgutachten für Oldtimer, Sportwagen und Sonderfahrzeuge für Versicherungseinstufungen oder Verkauf.</p>
          </div>
        </div>
      </div>

      {/* Modern Call-to-Action Banner */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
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
          
          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-10">
            
            {/* Left side */}
            <div className="flex items-center gap-6">
              {/* Animated phone icon */}
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl group-hover:bg-white/30 transition-all duration-500"></div>
                <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <Phone className="w-7 h-7 md:w-8 md:h-8 text-white group-hover:animate-pulse" />
                  {/* Pulse ring */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-white/30 animate-ping opacity-0 group-hover:opacity-75"></div>
                </div>
              </div>
              
              {/* Text content */}
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-400 uppercase tracking-widest">Soforthilfe 24/7</span>
                </div>
                <h3 className="text-xl md:text-2xl font-medium text-white brand-font mb-1">Unfall gehabt? Wir helfen sofort!</h3>
                <p className="text-slate-400 text-sm font-light hidden md:block">Kostenlose Erstberatung – Schnelle Hilfe vor Ort</p>
              </div>
            </div>
            
            {/* Right side - Phone number */}
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Jetzt anrufen</p>
                <p className="text-2xl md:text-3xl font-light text-white tracking-wide group-hover:text-emerald-400 transition-colors duration-300">
                  0172 <span className="font-medium">6175571</span>
                </p>
              </div>
              
              {/* Arrow button */}
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-500">
                <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:text-black group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
          </div>
          
          {/* Bottom shine line */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </a>
      </div>
    </section>
  );
};

export default Expertise;