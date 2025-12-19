import React, { useState, useEffect } from 'react';
import LogoImg from '../Bilder/Logo.jpg';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isHomePage = location.pathname === '/' || location.pathname === '/Startseite';
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track scroll position to detect active section
  useEffect(() => {
    if (!isHomePage) {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      const sectionIds = ['gutachten-und-leistungen', 'ueber-uns', 'unsere-expertise', 'ihre-vorteile', 'faq', 'kontakt'];
      
      // Use getBoundingClientRect for accurate position relative to viewport
      let current = 'hero';
      
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is at or above 150px from the top of viewport
          if (rect.top <= 150) {
            current = id;
          }
        }
      }
      
      setActiveSection(current);
    };

    // Run immediately
    handleScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Also run after a short delay to catch initial state
    const timeout = setTimeout(handleScroll, 100);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeout);
    };
  }, [isHomePage]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Function to handle smooth scroll to section
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // Update URL: use /Startseite for the hero target, otherwise use the section id
      const newPath = sectionId === 'hero' ? '/Startseite' : `/${sectionId}`;
      window.history.pushState(null, '', newPath);
    } else {
      // If the target section isn't present (we're on another page like Impressum/Datenschutz),
      // navigate to the corresponding route so the homepage/SectionRedirect can handle scrolling.
      const targetPath = sectionId === 'hero' ? '/Startseite' : `/${sectionId}`;
      window.location.href = targetPath;
    }
    setMobileMenuOpen(false);
  };

  // Helper function to get link classes based on active section
  const getLinkClasses = (sectionId: string) => {
    const isActive = activeSection === sectionId;
    return `hover:text-white transition-colors uppercase ${isActive ? 'text-white border-b border-white pb-1' : ''}`;
  };

  // Mobile link classes
  const getMobileLinkClasses = (sectionId: string) => {
    const isActive = activeSection === sectionId;
    return `text-2xl font-light tracking-wide transition-colors ${isActive ? 'text-white' : 'text-slate-400 hover:text-white'}`;
  };

  return (
    <>
      <nav className="fixed w-full z-50 top-0 border-b border-white/5 bg-black/40 backdrop-blur-xl supports-[backdrop-filter]:bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 sm:gap-4 group">
            {/* Logo Image with soft edges */}
              <div className="relative h-10 sm:h-16 flex-shrink-0">
              <img 
                src={LogoImg}
                alt="Uruc Gutachten Logo" 
                className="h-10 sm:h-16 w-auto object-contain rounded-lg shadow-lg shadow-black/30"
                style={{ maskImage: 'linear-gradient(to right, black 80%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, black 80%, transparent 100%)' }}
              />
            </div>
            {/* Logo Type */}
            <div className="flex flex-col justify-center">
              <span className="brand-font text-[10px] sm:text-xs leading-none tracking-[0.15em] sm:tracking-[0.25em] font-medium text-white">URUC</span>
              <span className="brand-font text-[8px] sm:text-[10px] leading-none tracking-[0.15em] sm:tracking-[0.25em] font-normal text-white/50 mt-[2px] sm:mt-[3px]">SACHVERSTÄNDIGENBÜRO</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-[11px] font-medium tracking-widest text-slate-300">
            <Link
              to="/"
              onClick={(e) => scrollToSection(e as any, 'hero')}
              className={getLinkClasses('hero')}
            >
              Startseite
            </Link>
            <a href="/gutachten-und-leistungen" onClick={(e) => scrollToSection(e, 'gutachten-und-leistungen')} className={getLinkClasses('gutachten-und-leistungen')}>Leistungen</a>
            <a href="/ueber-uns" onClick={(e) => scrollToSection(e, 'ueber-uns')} className={getLinkClasses('ueber-uns')}>Über uns</a>
            <a href="/unsere-expertise" onClick={(e) => scrollToSection(e, 'unsere-expertise')} className={getLinkClasses('unsere-expertise')}>Unsere Expertise</a>
            <a href="/ihre-vorteile" onClick={(e) => scrollToSection(e, 'ihre-vorteile')} className={getLinkClasses('ihre-vorteile')}>Ihre Vorteile</a>
            <a href="/faq" onClick={(e) => scrollToSection(e, 'faq')} className={getLinkClasses('faq')}>FAQ</a>
            <a href="/kontakt" onClick={(e) => scrollToSection(e, 'kontakt')} className="px-6 py-2.5 border border-white/10 bg-white/5 text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 uppercase">
              Kontakt
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menü öffnen"
          >
            {mobileMenuOpen ? <X width={24} height={24} /> : <Menu width={24} height={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6 pt-16">
          <a href="/" onClick={(e) => scrollToSection(e, 'hero')} className={getMobileLinkClasses('hero')}>
            Startseite
          </a>
          <a href="/gutachten-und-leistungen" onClick={(e) => scrollToSection(e, 'gutachten-und-leistungen')} className={getMobileLinkClasses('gutachten-und-leistungen')}>
            Leistungen
          </a>
          <a href="/ueber-uns" onClick={(e) => scrollToSection(e, 'ueber-uns')} className={getMobileLinkClasses('ueber-uns')}>
            Über uns
          </a>
          <a href="/unsere-expertise" onClick={(e) => scrollToSection(e, 'unsere-expertise')} className={getMobileLinkClasses('unsere-expertise')}>
            Unsere Expertise
          </a>
          <a href="/ihre-vorteile" onClick={(e) => scrollToSection(e, 'ihre-vorteile')} className={getMobileLinkClasses('ihre-vorteile')}>
            Ihre Vorteile
          </a>
          <a href="/faq" onClick={(e) => scrollToSection(e, 'faq')} className={getMobileLinkClasses('faq')}>
            FAQ
          </a>
          <a 
            href="/kontakt" 
            onClick={(e) => scrollToSection(e, 'kontakt')} 
            className="mt-4 px-8 py-3 bg-white text-black font-medium rounded-full text-lg"
          >
            Kontakt
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;