import React, { useRef } from 'react';
import { Star, MessageSquareQuote, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';

const testimonials = [
  {
    name: "Thomas Weber",
    role: "Porsche 911 Besitzer",
    initials: "TW",
    text: "Nach einem unverschuldeten Unfall war ich überfordert. Das Team von Uruc hat alles übernommen. Das Gutachten war extrem detailliert und die Versicherung hat sofort reguliert.",
    color: "from-indigo-500 to-purple-500",
    text_color: "text-indigo-200",
    bg_glow: "bg-indigo-500/10"
  },
  {
    name: "Michael Jäger",
    role: "Private Car Collection",
    initials: "MJ",
    text: "Für meine Oldtimer-Sammlung brauchte ich verlässliche Wertgutachten für die Versicherung. Die Expertise hier ist beeindruckend – man merkt sofort, dass hier echte Enthusiasten am Werk sind.",
    color: "from-emerald-500 to-teal-500",
    text_color: "text-emerald-200",
    bg_glow: "bg-emerald-500/10"
  },
  {
    name: "Dr. Robert Lang",
    role: "Fachanwalt Verkehrsrecht",
    initials: "RL",
    text: "Als Anwalt arbeite ich seit Jahren mit Uruc zusammen. Die Gutachten sind gerichtsfest, technisch einwandfrei und präzise formuliert. Mein bevorzugter Partner für komplexe Haftpflichtschäden.",
    color: "from-amber-500 to-orange-500",
    text_color: "text-amber-200",
    bg_glow: "bg-amber-500/10"
  },
  {
    name: "Sandra Klein",
    role: "Fuhrparkmanagerin",
    initials: "SK",
    text: "Kompetent, schnell und vor allem: vor Ort. Der Gutachter kam direkt zu uns in den Betrieb. Für unser Fuhrparkmanagement der ideale Partner. Absolut empfehlenswert für Flottenbetreiber.",
    color: "from-blue-500 to-cyan-500",
    text_color: "text-blue-200",
    bg_glow: "bg-blue-500/10"
  }
];

const Testimonials: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 450; // Breite einer Karte + Gap
      const container = scrollContainerRef.current;
      const targetScroll = direction === 'left' 
        ? container.scrollLeft - scrollAmount 
        : container.scrollLeft + scrollAmount;
      
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 relative overflow-hidden border-t border-white/5">
       {/* Gradient Background */}
       <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d11] via-[#0f1015] to-[#0e0e14]"></div>
       
       {/* Ambient Background */}
       <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-900/8 blur-[150px] rounded-full pointer-events-none"></div>
       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-900/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-xl mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest text-slate-300 font-medium">
                <MessageSquareQuote width={14} height={14} />
                <span>Rezensionen</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-light text-white brand-font tracking-tight">
                Vertrauen ist <span className="text-slate-500">messbar.</span>
            </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
            
            {/* Nav Button Left - Positioned OUTSIDE */}
            <button 
                onClick={() => scroll('left')}
                className="hidden md:flex absolute -left-20 top-1/2 -translate-y-1/2 z-30 w-16 h-16 rounded-full border border-white/10 bg-white/[0.03] text-white hover:bg-white hover:text-black hover:scale-110 hover:border-white transition-all duration-300 items-center justify-center backdrop-blur-md"
                aria-label="Previous slide"
            >
                <ChevronLeft size={28} strokeWidth={1} />
            </button>

            {/* Nav Button Right - Positioned OUTSIDE */}
            <button 
                onClick={() => scroll('right')}
                className="hidden md:flex absolute -right-20 top-1/2 -translate-y-1/2 z-30 w-16 h-16 rounded-full border border-white/10 bg-white/[0.03] text-white hover:bg-white hover:text-black hover:scale-110 hover:border-white transition-all duration-300 items-center justify-center backdrop-blur-md"
                aria-label="Next slide"
            >
                <ChevronRight size={28} strokeWidth={1} />
            </button>

            {/* Scroll Area */}
            <div 
                ref={scrollContainerRef}
                className="flex gap-5 overflow-x-auto py-8 px-4 -mx-4 scroll-smooth snap-x hide-scrollbar"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {testimonials.map((item, index) => (
                    <div 
                        key={index} 
                        className={`min-w-[300px] md:min-w-[340px] snap-center transition-all duration-500 ease-out hover:z-20 ${
                            index % 2 === 0 ? 'rotate-1 hover:rotate-0' : '-rotate-1 hover:rotate-0'
                        } hover:scale-[1.02] hover:-translate-y-2`}
                    >
                        <div className="group relative h-full bg-[#0a0a0a] border border-white/5 p-7 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-black/80">
                            
                            {/* Decorative Gradient Background inside Card */}
                            <div className={`absolute top-0 right-0 w-48 h-48 ${item.bg_glow} blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
                            
                            {/* Huge Quote Icon BG */}
                            <div className="absolute -bottom-2 -right-2 text-white/[0.02] group-hover:text-white/[0.04] transition-colors duration-500 pointer-events-none rotate-12">
                                <Quote size={140} strokeWidth={1.5} />
                            </div>

                            {/* Card Content */}
                            <div className="relative z-10 flex flex-col h-full">
                                
                                {/* Header */}
                                <div className="flex items-center justify-between mb-5">
                                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} p-[1px]`}>
                                        <div className="w-full h-full rounded-xl bg-[#0a0a0a] flex items-center justify-center">
                                            <span className={`text-xs font-bold ${item.text_color} brand-font tracking-wider`}>{item.initials}</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-0.5 text-amber-500/80 bg-white/5 px-2 py-1 rounded-full border border-white/5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={10} fill="currentColor" strokeWidth={0} />
                                        ))}
                                    </div>
                                </div>

                                {/* Text */}
                                <p className="text-slate-300 text-sm font-light leading-relaxed mb-6 flex-grow">
                                    "{item.text}"
                                </p>

                                {/* Author */}
                                <div className="pt-4 border-t border-white/5 flex items-center gap-2">
                                    {index === 2 ? <ShieldCheck size={14} className="text-amber-500" /> : null}
                                    <div>
                                        <h4 className="text-white text-sm font-medium brand-font tracking-wide">{item.name}</h4>
                                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                
                {/* Spacer for right padding scroll */}
                <div className="min-w-[20px]"></div>
            </div>

            {/* Mobile scroll indicators - small subtle arrows */}
            <div className="md:hidden pointer-events-none">
              {/* Left arrow indicator */}
              <div className="absolute left-2 top-1/2 -translate-y-1/2 z-20">
                <div className="w-6 h-6 rounded-full bg-black/60 border border-white/10 flex items-center justify-center backdrop-blur-sm">
                  <ChevronLeft className="w-3 h-3 text-white/50" />
                </div>
              </div>
              {/* Right arrow indicator */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2 z-20">
                <div className="w-6 h-6 rounded-full bg-black/60 border border-white/10 flex items-center justify-center backdrop-blur-sm animate-pulse">
                  <ChevronRight className="w-3 h-3 text-white/70" />
                </div>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;