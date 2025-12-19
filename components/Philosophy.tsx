import React from 'react';
import { ArrowUpRight, ShieldCheck, BadgeCheck } from 'lucide-react';

const Philosophy: React.FC = () => {
  return (
    <section id="gutachten-und-leistungen" className="relative py-12 sm:py-20 px-4 sm:px-6 border-b border-white/5">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0d0d11] via-[#0f0f14] to-[#0e1016]"></div>
        
        {/* Subtle glow background for this specific section */}
        <div className="pointer-events-none absolute z-0 inset-0 overflow-visible">
            <div className="absolute -top-20 -left-20 h-96 w-96 rounded-full bg-indigo-500/8 blur-[120px]"></div>
            <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-violet-500/5 blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
            
            {/* Intro Text Block */}
            <div className="mb-10 sm:mb-14 w-full">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.05] text-white brand-font font-light tracking-tight mb-4 sm:mb-5">
                  KFZ-Gutachten <br className="lg:hidden" />
                  <span className="text-slate-400">rund um Ihr Kraftfahrzeug</span>
                </h2>
                <p className="text-sm sm:text-base text-slate-400 font-light leading-relaxed w-full tracking-wide">
                  Nach einem unverschuldeten Unfall liegt die Wahl bei Ihnen: Sie haben das gesetzliche Recht auf einen unabhängigen Sachverständigen Ihrer Wahl. Wir erstellen für Sie ein fachgerechtes Schadensgutachten nach höchsten Richtlinien, damit Sie gegenüber der gegnerischen Versicherung optimal aufgestellt sind und keine wertvollen Ansprüche verlieren.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            {/* Visual (Left) */}
            <div className="relative group">
                {/* Simulated Border Gradient via Padding and Background */}
                <div className="p-[1px] rounded-[32px] bg-gradient-to-br from-white/10 via-white/5 to-transparent relative z-10">
                    <div className="overflow-hidden rounded-[31px] bg-[#050505] relative">
                        {/* Inner Image */}
                        <div className="relative h-[400px] sm:h-[500px] w-full group overflow-hidden">
                             <img 
                                src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=2693&auto=format&fit=crop" 
                                alt="Modern Car Interior Tech" 
                                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out" 
                             />
                             {/* Overlay Gradient */}
                             <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
                             
                             {/* Floating UI Elements over Image (Quote) */}
                             <div className="absolute bottom-8 left-6 right-6 sm:left-8 sm:right-8">
                                <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden group/quote">
                                    {/* Subtle sheen effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/quote:translate-x-full transition-transform duration-1000"></div>
                                    
                                    <div className="flex gap-4 relative z-10">
                                        <div className="w-1 bg-emerald-500 rounded-full h-auto flex-shrink-0"></div>
                                        <p className="text-base sm:text-lg font-light text-white italic leading-relaxed">
                                            "Präzision ist der Unterschied zwischen einer bloßen Schätzung und einem rechtssicheren Gutachten."
                                        </p>
                                    </div>
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
                {/* Decorative Back Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-emerald-500/20 rounded-[32px] blur-2xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
            </div>

            {/* Copy (Right) */}
            <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-white brand-font font-light tracking-tight mb-6">
                    Wir setzen Standards <br/>
                    <span className="text-slate-400">im Gutachtenwesen.</span>
                </h2>

                <p className="text-lg text-slate-400 font-light leading-relaxed mb-10 w-full">
                    Wir verbinden traditionellen kfz-technischen Sachverstand mit modernster digitaler Diagnosetechnik. Unsere Gutachten basieren auf faktenbasierten Datenanalysen, nicht auf Schätzungen.
                </p>

                {/* Feature Cards Stack - Modern & Elegant */}
                <div className="flex flex-col gap-5">
                    
                    {/* Feature 1: Schadensanalyse */}
                    <div className="group relative p-6 rounded-2xl bg-[#080808] border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden cursor-default">
                         {/* Ambient Glow (Indigo) */}
                         <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 blur-[60px] rounded-full group-hover:bg-indigo-500/20 transition-all duration-700"></div>
                         
                         <div className="relative z-10 flex items-start gap-6">
                           {/* Icon Box */}
                           <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-all duration-500">
                               <ShieldCheck width={22} strokeWidth={1.5} />
                           </div>
                           
                           <div className="flex-1 pt-1">
                               <div className="flex justify-between items-center mb-2">
                                   <h3 className="text-xl text-white brand-font font-normal tracking-wide group-hover:text-indigo-200 transition-colors">Schadensanalyse</h3>
                                   <ArrowUpRight className="text-white/20 w-5 h-5 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500" />
                               </div>
                               <p className="text-sm text-slate-400 font-light leading-relaxed pr-4">
                                   Detaillierte Dokumentation und Beweissicherung nach Herstellervorgaben für maximale Durchsetzbarkeit.
                               </p>
                           </div>
                         </div>
                    </div>

                    {/* Feature 2: Fahrzeugbewertung */}
                    <div className="group relative p-6 rounded-2xl bg-[#080808] border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden cursor-default">
                         {/* Ambient Glow (Emerald) */}
                         <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 blur-[60px] rounded-full group-hover:bg-emerald-500/20 transition-all duration-700"></div>
                         
                         <div className="relative z-10 flex items-start gap-6">
                           {/* Icon Box */}
                           <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-all duration-500">
                               <BadgeCheck width={22} strokeWidth={1.5} />
                           </div>
                           
                           <div className="flex-1 pt-1">
                               <div className="flex justify-between items-center mb-2">
                                   <div className="flex items-center gap-3">
                                        <h3 className="text-xl text-white brand-font font-normal tracking-wide group-hover:text-emerald-200 transition-colors">Fahrzeugbewertung</h3>
                                        <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full text-emerald-400/80 bg-emerald-500/5 border border-emerald-500/10 hidden sm:inline-block">
                                            Zertifiziert
                                        </span>
                                   </div>
                                   <ArrowUpRight className="text-white/20 w-5 h-5 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500" />
                               </div>
                               <p className="text-sm text-slate-400 font-light leading-relaxed pr-4">
                                   Präzise Wertermittlung für Klassiker, Sportwagen und Leasingrückläufer – marktgerecht und anerkannt.
                               </p>
                           </div>
                         </div>
                    </div>

                </div>

            </div>
            </div>
        </div>
    </section>
  );
};

export default Philosophy;