import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // If scrolling to hero, set readable path
  const scrollToSectionWithPath = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    const newPath = sectionId === 'hero' ? '/Startseite' : `/${sectionId}`;
    window.history.pushState(null, '', newPath);
  };

  return (
    <footer className="border-t border-white/5 py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-12">
          
          {/* Left Column - Brand & Description */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1 flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="flex flex-col items-start gap-[3px] py-1">
                <div className="w-3 h-[1.5px] bg-white rounded-full group-hover:w-5 transition-all duration-300"></div>
                <div className="w-2 h-[1.5px] bg-white/70 rounded-full group-hover:w-5 transition-all duration-300 delay-75"></div>
                <div className="w-4 h-[1.5px] bg-white rounded-full group-hover:w-5 transition-all duration-300 delay-100"></div>
              </div>
              <span className="brand-font text-sm font-medium text-white tracking-[0.2em]">URUC SACHVERSTÄNDIGENBÜRO</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Professionelle KFZ-Gutachten mit über 12 Jahren Erfahrung – unabhängig, zuverlässig und auf Ihrer Seite.
            </p>
          </div>

          {/* Second Column - Pages */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-2">Navigation</h3>
            <nav className="flex flex-col gap-3">
              <button onClick={() => scrollToSectionWithPath('hero')} className="text-sm text-slate-400 hover:text-white transition-colors text-left">Startseite</button>
              <button
                onClick={() => scrollToSection('gutachten-und-leistungen')}
                className="text-sm text-slate-400 hover:text-white transition-colors text-left"
              >
                Leistungen
              </button>
              <button
                onClick={() => scrollToSection('ueber-uns')}
                className="text-sm text-slate-400 hover:text-white transition-colors text-left"
              >
                Über uns
              </button>
              <button
                onClick={() => scrollToSection('unsere-expertise')}
                className="text-sm text-slate-400 hover:text-white transition-colors text-left"
              >
                Unsere Expertise
              </button>
              <button
                onClick={() => scrollToSection('ihre-vorteile')}
                className="text-sm text-slate-400 hover:text-white transition-colors text-left"
              >
                Ihre Vorteile
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-sm text-slate-400 hover:text-white transition-colors text-left"
              >
                FAQ
              </button>
            </nav>
          </div>

          {/* Third Column - Legal */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-2">Rechtliches</h3>
            <nav className="flex flex-col gap-3">
              <Link to="/impressum" className="text-sm text-slate-400 hover:text-white transition-colors">Impressum</Link>
              <Link to="/datenschutz" className="text-sm text-slate-400 hover:text-white transition-colors">Datenschutz</Link>
            </nav>
          </div>

          {/* Fourth Column - Contact */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-2">Kontakt</h3>
            <button
              onClick={() => scrollToSection('kontakt')}
              className="group relative inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-black font-medium rounded-sm text-xs sm:text-sm hover:bg-slate-200 transition-all duration-300 shadow-lg shadow-black/10 hover:shadow-black/20 w-full sm:w-auto"
            >
              Jetzt Kontakt aufnehmen
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Bottom Bar - Copyright */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} Uruc Sachverständigenbüro. Alle Rechte vorbehalten.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;