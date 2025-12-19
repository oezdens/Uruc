import React from 'react';
import { Wallet, Zap, FileCheck, CheckCircle2 } from 'lucide-react';

const vorteilData = [
  {
    id: '01',
    title: '100% Kostenfrei',
    description: 'Bei einem unverschuldeten Unfall entstehen für Sie keine Kosten – wir rechnen direkt mit der gegnerischen Versicherung ab.',
    icon: Wallet,
    features: ['Keine Vorleistung', 'Direkte Abrechnung', 'Volle Erstattung']
  },
  {
    id: '02',
    title: 'Schnelligkeit',
    description: 'Wir sind innerhalb kürzester Zeit bei Ihnen vor Ort (Home-Office, Werkstatt oder Unfallort) und erstellen Ihr Gutachten meist in 24h.',
    icon: Zap,
    features: ['24h Gutachten', 'Flexible Termine', 'Vor-Ort-Service']
  },
  {
    id: '03',
    title: 'Volle Abwicklung',
    description: 'Wir dokumentieren nicht nur den Schaden, sondern unterstützen Sie bei der gesamten Kommunikation mit Versicherungen und Anwälten.',
    icon: FileCheck,
    features: ['Versicherungskontakt', 'Anwaltskoordination', 'Komplettservice']
  }
];

const IntroSection: React.FC = () => {
  return (
    <section id="ihre-vorteile" className="px-4 sm:px-6 py-12 sm:py-20 relative border-b border-white/5">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0e0e10] via-[#101014] to-[#0c0c10]"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/5 blur-[150px] rounded-full pointer-events-none"></div>
      {/* --- VORTEILE --- */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-12">
           <div className="w-full">
             <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest text-slate-200 font-medium">
               <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_10px_rgba(255,255,255,0.5)]"></span>
               Kundenservice
             </div>
             <h2 className="text-xl sm:text-2xl md:text-4xl font-light text-white brand-font tracking-tight mb-3 sm:mb-4">
               Unsere Vorteile <span className="text-slate-500">für Sie.</span>
             </h2>
             <p className="text-sm sm:text-base text-slate-400 font-light leading-relaxed tracking-wide w-full max-w-none">
               Verlassen Sie sich auf einen reibungslosen Ablauf. Von der schnellen Begutachtung vor Ort bis zur vollständigen Abwicklung mit der Versicherung – wir maximieren Ihre Sicherheit und minimieren Ihren Aufwand.
             </p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {vorteilData.map((item) => (
            <div key={item.id} className="group relative">
              
              {/* Card Container - Same style as Services */}
              <div className="rounded-2xl bg-[#0a0a0f]/80 backdrop-blur-sm border border-white/10 overflow-hidden transition-all duration-500 group-hover:border-white/20 group-hover:translate-y-[-4px] shadow-lg group-hover:shadow-xl group-hover:shadow-indigo-900/20">
                
                {/* Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Content */}
                <div className="relative z-10 p-5 sm:p-8 flex flex-col">
                  
                  {/* Top: Icon & ID */}
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:bg-white/10 transition-all duration-500">
                      <item.icon width={20} strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-xs text-white/20 group-hover:text-white/40 transition-colors">/{item.id}</span>
                  </div>

                  {/* Middle: Title & Desc */}
                  <div className="mb-6">
                    <h3 className="text-xl sm:text-2xl text-white font-medium brand-font mb-3 sm:mb-4 group-hover:translate-x-1 transition-transform duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 font-light leading-relaxed group-hover:text-slate-300 transition-colors">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom: Features List */}
                  <div className="border-t border-white/5 pt-6">
                    <ul className="space-y-3">
                      {item.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-500 group-hover:text-slate-300 transition-colors duration-300">
                          <CheckCircle2 width={12} className="text-white/20 group-hover:text-white/60" />
                          <span className="uppercase tracking-wider">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IntroSection;