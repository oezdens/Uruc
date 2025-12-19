import React from 'react';

const IntroText: React.FC = () => {
  return (
    <section id="intro" className="px-6 py-16 relative border-b border-white/5">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c] via-[#0e0e12] to-[#0f0f14]"></div>
      <div className="max-w-7xl mx-auto text-center lg:text-left relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl leading-[1.05] text-white brand-font font-light tracking-tight mb-5">
          KFZ-Gutachten <br className="lg:hidden" />
          <span className="text-slate-400">rund um Ihr Kraftfahrzeug</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-400 font-light leading-relaxed w-full mx-auto lg:mx-0 tracking-wide">
          Nach einem unverschuldeten Unfall liegt die Wahl bei Ihnen: Sie haben das gesetzliche Recht auf einen unabhängigen Sachverständigen Ihrer Wahl. Wir erstellen für Sie ein fachgerechtes Schadensgutachten nach höchsten Richtlinien, damit Sie gegenüber der gegnerischen Versicherung optimal aufgestellt sind und keine wertvollen Ansprüche verlieren.
        </p>
      </div>
    </section>
  );
};

export default IntroText;