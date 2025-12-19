import React, { useState } from 'react';
import { Plus, HelpCircle, ArrowRight, ArrowLeft } from 'lucide-react';

const faqData = [
  {
    id: 'faq-1',
    category: 'Allgemein',
    question: 'Wann sollte ich einen Gutachter beauftragen?',
    answer: 'Sobald Sie unverschuldet in einen Unfall verwickelt sind (Haftpflichtschaden), haben Sie das Recht auf einen unabhängigen Sachverständigen. Dies ist wichtig, um den Schaden und die Wertminderung beweissicher zu dokumentieren, damit die gegnerische Versicherung keine Kürzungen vornimmt.'
  },
  {
    id: 'faq-2',
    category: 'Kosten',
    question: 'Wer trägt die Kosten für das Gutachten?',
    answer: 'Bei einem unverschuldeten Unfall muss die gegnerische Versicherung die Kosten für den KFZ-Sachverständigen zu 100% übernehmen. Für Sie ist unser Service in diesem Fall vollständig kostenlos. Wir rechnen direkt mit der Versicherung ab.'
  },
  {
    id: 'faq-3',
    category: 'Ablauf',
    question: 'Wie schnell erfolgt die Begutachtung?',
    answer: 'Wir verstehen, dass Zeit eine wichtige Rolle spielt. Daher bieten wir Ihnen in der Regel einen Besichtigungstermin innerhalb von 24 Stunden an – flexibel bei Ihnen zu Hause, am Arbeitsplatz oder in der Werkstatt.'
  }
];

const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-12 sm:py-20 lg:py-28 relative border-b border-white/5 overflow-hidden">
      {/* Beautiful Gradient Background - same as Services */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0c0c0c] via-[#0f1419] to-[#0c1220]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent"></div>
      
      {/* Subtle Glow Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-900/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-slate-700/10 blur-[120px] rounded-full"></div>
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <section className="relative">
          <div className="md:mb-12 grid md:grid-cols-12 mb-12 gap-x-6 gap-y-6 items-end">
            {/* Left: Meta + Title + Subtitle */}
            <div className="md:col-span-12 space-y-4">
              {/* Eyebrow: Label with Icon */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest text-slate-300 font-medium">
                <HelpCircle width={14} height={14} />
                <span>FAQ</span>
              </div>

              {/* Title */}
              <h2 className="text-2xl md:text-4xl font-light text-white tracking-tight brand-font">
                Häufig gestellte <span className="text-slate-500">Fragen.</span>
              </h2>

              {/* Subtitle */}
              <p className="sm:text-base text-sm text-zinc-400 w-full max-w-none font-light leading-relaxed">
                Hier finden Sie Antworten auf die wichtigsten Fragen rund um den Ablauf, die Kosten und Ihre Rechte nach einem Unfall.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Layout */}
        <div className="grid md:grid-cols-12 gap-x-12 gap-y-6 items-stretch">
          {/* Left: FAQ list */}
          <div className="md:col-span-7">
            <div className="divide-y divide-white/10">
              {faqData.map((faq) => (
                <div key={faq.id} className="pt-6 pb-6">
                  <div className="text-[11px] uppercase font-medium text-neutral-500/80 tracking-wide mb-2">
                    {faq.category}
                  </div>
                  <button 
                    onClick={() => toggleFAQ(faq.id)} 
                    className="group flex items-center justify-between w-full text-left focus:outline-none" 
                  >
                    <h3 className={`text-2xl sm:text-3xl font-light tracking-tight transition-colors duration-300 brand-font ${openId === faq.id ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                      {faq.question}
                    </h3>
                    <span className={`ml-4 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 group-hover:bg-white/10 transition-all duration-300 flex-shrink-0 text-indigo-300 ${openId === faq.id ? 'rotate-45 bg-white text-black border-white' : ''}`}>
                       <Plus width={20} height={20} />
                    </span>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-500 ease-in-out ${openId === faq.id ? 'max-h-64 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="pt-2 pb-2">
                        <p className="text-white/70 text-base leading-relaxed font-light">
                        {faq.answer}
                        </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual preview */}
          <div className="md:col-span-5 hidden md:block">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] ring-1 ring-white/10 h-full min-h-[400px]">
              <div className="absolute inset-0" style={{
                background: 'radial-gradient(90% 80% at 100% 0%, rgba(99, 102, 241, 0.1) 0%, rgba(0,0,0,0) 60%), linear-gradient(120deg, rgba(99, 102, 241, 0.05) 0%, rgba(0,0,0,0) 40%)',
                mixBlendMode: 'screen'
              }}></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="relative flex-1 h-full">
                  <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop" alt="FAQ preview" className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700" />
                  
                  {/* Card Content Overlay */}
                  <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black via-black/80 to-transparent">
                      <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white mb-4 border border-white/10">
                          <HelpCircle width={24} />
                      </div>
                      <h4 className="text-white text-xl brand-font mb-2">Persönliche Beratung?</h4>
                      <p className="text-slate-400 text-sm mb-4">Gerne beantworten wir Ihre spezifischen Fragen am Telefon.</p>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10"></div>
            </div>
          </div>
        </div>

        {/* Mobile caret indicators: subtle arrows to hint horizontal content */}
        <div className="md:hidden">
          <div className="pointer-events-none">
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <div className="w-8 h-8 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-white/80 shadow-sm">
                <ArrowRight className="w-4 h-4 text-white/80" />
              </div>
            </div>
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <div className="w-8 h-8 rounded-full bg-white/6 border border-white/10 flex items-center justify-center text-white/60 shadow-sm">
                <ArrowLeft className="w-4 h-4 text-white/60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;