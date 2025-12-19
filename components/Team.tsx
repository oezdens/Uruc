import React from 'react';
import { Award, Users, Sparkles, ArrowRight } from 'lucide-react';

const Team: React.FC = () => {
  return (
    <section id="ueber-uns" className="py-16 sm:py-32 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[#0a0a0a]"></div>
      
      {/* Animated Gradient Orbs */}
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-gradient-to-r from-slate-500/10 to-slate-400/10 rounded-full blur-[100px]"></div>
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }}></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header - Asymmetric */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-12 lg:mb-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 mb-4 lg:mb-6 px-3 lg:px-4 py-1.5 lg:py-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[9px] lg:text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-medium">
              <Users className="w-3 h-3" />
              Familie & Expertise
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-light text-white brand-font tracking-tight leading-[1.1]">
              Zwei Generationen.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 via-slate-300 to-slate-500">
                Eine Vision.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-slate-400 text-base lg:text-lg font-light leading-relaxed border-l-2 border-emerald-500/30 pl-4 lg:pl-6">
              Unser Familienbetrieb vereint langjährige Erfahrung mit frischem Know-how – 
              für Gutachten, die keine Kompromisse kennen.
            </p>
          </div>
        </div>

        {/* Team Cards - Bento Grid Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Father Card - Large */}
          <div className="lg:col-span-7 group">
            <div className="relative h-full rounded-3xl overflow-hidden">
              {/* Animated Border */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-emerald-500/50 via-transparent to-emerald-500/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm"></div>
              
              {/* Card Content */}
              <div className="relative h-full bg-gradient-to-br from-[#111115] to-[#0d0d10] rounded-3xl border border-white/10 p-6 sm:p-10 group-hover:border-white/20 transition-all duration-500">
                
                {/* Floating Badge */}
                <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider">Gründer</span>
                  </div>
                </div>

                {/* Large Number */}
                <div className="mb-6 sm:mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl sm:text-8xl md:text-9xl font-extralight text-white/5 brand-font group-hover:text-white/10 transition-colors duration-500">12</span>
                    <span className="text-2xl text-white/20 font-light">+</span>
                  </div>
                  <span className="text-sm text-slate-500 uppercase tracking-[0.2em] -mt-4 block">Jahre Erfahrung</span>
                </div>

                {/* Name & Role */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-3xl md:text-4xl font-medium text-white brand-font mb-2 group-hover:translate-x-2 transition-transform duration-500">
                      Muammer Uruc
                    </h3>
                    <p className="text-emerald-400/80 text-sm uppercase tracking-[0.15em] font-medium">
                      Kfz-Sachverständiger
                    </p>
                  </div>
                  
                  <p className="text-slate-400 font-light leading-relaxed max-w-md">
                    Mit über einem Jahrzehnt Erfahrung in der Fahrzeugbewertung hat Muammer das Sachverständigenbüro 
                    aufgebaut und zu einer vertrauenswürdigen Anlaufstelle für präzise Gutachten gemacht.
                  </p>

                  {/* Skills Tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {['Schadensgutachten', 'Wertgutachten', 'Fahrzeugbewertung'].map((skill) => (
                      <span key={skill} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400 hover:bg-white/10 hover:text-white transition-all cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Decorative Line */}
                <div className="absolute bottom-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"></div>
              </div>
            </div>
          </div>

          {/* Right Column - Son + Stats */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Son Card */}
            <div className="group flex-1">
              <div className="relative h-full rounded-3xl overflow-hidden">
                {/* Animated Border */}
                <div className="absolute -inset-[1px] bg-gradient-to-r from-slate-400/50 via-transparent to-slate-400/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm"></div>
                
                <div className="relative h-full bg-gradient-to-br from-[#111115] to-[#0d0d10] rounded-3xl border border-white/10 p-8 group-hover:border-white/20 transition-all duration-500">
                  
                  {/* Badge */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-500/10 border border-slate-500/20">
                      <Sparkles className="w-3 h-3 text-slate-400" />
                      <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">Next Generation</span>
                    </div>
                  </div>

                  {/* Name & Role */}
                  <div className="space-y-3">
                    <h3 className="text-2xl md:text-3xl font-medium text-white brand-font group-hover:translate-x-2 transition-transform duration-500">
                      Ömer Uruc
                    </h3>
                    <p className="text-slate-400/80 text-sm uppercase tracking-[0.15em] font-medium">
                      Kfz-Sachverständiger
                    </p>
                    <p className="text-slate-500 font-light text-sm leading-relaxed">
                      Als Teil der nächsten Generation bringt Ömer frische Perspektiven und 
                      moderne Methoden in unser Familienunternehmen ein.
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {['Schadensgutachten', 'Wertgutachten', 'Fahrzeugbewertung'].map((skill) => (
                      <span key={skill} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="group">
              <div className="relative rounded-3xl overflow-hidden">
                <div className="absolute -inset-[1px] bg-gradient-to-r from-white/20 via-transparent to-white/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm"></div>
                
                <div className="relative bg-gradient-to-br from-white/[0.03] to-transparent rounded-3xl border border-white/10 p-8 group-hover:border-white/20 transition-all duration-500">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-light text-white brand-font mb-1">2.500<span className="text-emerald-400">+</span></div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider">Gutachten</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-light text-white brand-font mb-1">100<span className="text-emerald-400">%</span></div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider">Unabhängig</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex justify-center">
          <a
            href="#kontakt"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('kontakt');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-4 px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-500"
          >
            <span className="text-sm font-medium uppercase tracking-wider">Lernen Sie uns kennen</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Team;
