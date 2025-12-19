import React from 'react';
import { CarFront, BarChart3, Search, FileBadge, ArrowUpRight, CheckCircle2 } from 'lucide-react';

const servicesData = [
  {
    id: '01',
    title: 'Schadensgutachten',
    description: 'Komplexe Unfallabwicklung aus einer Hand. Wir übernehmen die technische Beweissicherung und Kommunikation zur Durchsetzung Ihrer Ansprüche.',
    icon: CarFront,
    features: ['Haftpflichtgutachten', 'Beweissicherung', 'Reparaturbestätigung']
  },
  {
    id: '02',
    title: 'Wertermittlung',
    description: 'Präzise Marktwertermittlung für exklusive Fahrzeuge. Ob für Versicherungen, Verkauf oder Bilanzierung – wir liefern belastbare Zahlen.',
    icon: BarChart3,
    features: ['Classic Data', 'Wiederbeschaffungswert', 'Händlereinkaufswert']
  },
  {
    id: '03',
    title: 'Beratung & Prüfung',
    description: 'Technische Due Diligence vor dem Fahrzeugkauf oder nach Reparaturen. Wir prüfen Lackdichte, Spaltmaße und Vorschäden.',
    icon: Search,
    features: ['Kaufberatung', 'Lackschichtmessung', 'Rechnungsprüfung']
  },
  {
    id: '04',
    title: 'Sondergutachten',
    description: 'Spezialisierte Expertise für nicht alltägliche Fälle. Von Brandschäden bis zu technischen Mängeln an Aggregaten und Motoren.',
    icon: FileBadge,
    features: ['Motorschäden', 'Brandschäden', 'Diebstahlschäden']
  }
];

const Services: React.FC = () => {
  return (
    <section id="unsere-expertise" className="py-12 sm:py-20 relative border-b border-white/5 overflow-hidden">
      {/* Beautiful Gradient Background - same as FAQ */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c0c] via-[#0f1419] to-[#0c1220]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent"></div>
      
      {/* Subtle Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-slate-700/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-700/10 blur-[120px] rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] sm:text-[10px] uppercase tracking-widest text-slate-300 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Kernkompetenzen
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white brand-font tracking-tight mb-2 sm:mb-3">
              Unsere <span className="text-slate-500">Expertise.</span>
            </h2>
            <p className="text-slate-400 font-light text-sm md:text-base leading-relaxed">
              Wir bieten ein ganzheitliches Spektrum an sachverständigen Dienstleistungen für anspruchsvolle Fahrzeughalter und Sammler.
            </p>
          </div>
          
          <div className="hidden md:block">
            <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent"></div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {servicesData.map((service) => (
            <div key={service.id} className="group relative">
              
              {/* Card Container */}
              <div className="rounded-2xl bg-[#0a0a0f]/80 backdrop-blur-sm border border-white/10 overflow-hidden transition-all duration-500 group-hover:border-white/20 group-hover:translate-y-[-4px] shadow-lg group-hover:shadow-xl group-hover:shadow-indigo-900/20">
                
                {/* Hover Background - Elegant Gray Tone */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                
                {/* Content */}
                <div className="relative z-10 p-8 flex flex-col">
                  
                  {/* Top: Icon & ID */}
                  <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:bg-white/10 transition-all duration-500">
                      <service.icon width={20} strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-xs text-white/20 group-hover:text-white/40 transition-colors">/{service.id}</span>
                  </div>

                  {/* Middle: Title & Desc */}
                  <div className="mb-6">
                    <h3 className="text-2xl text-white font-medium brand-font mb-4 group-hover:translate-x-1 transition-transform duration-300">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 font-light leading-relaxed group-hover:text-slate-300 transition-colors">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom: Features List */}
                  <div className="border-t border-white/5 pt-6">
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-500 group-hover:text-slate-300 transition-colors duration-300">
                          <CheckCircle2 width={12} className="text-white/20 group-hover:text-white/60" />
                          <span className="uppercase tracking-wider">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Corner Action */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <ArrowUpRight width={16} className="text-white" />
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

export default Services;