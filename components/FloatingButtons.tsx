import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const FloatingButtons: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Get hero section height (approximately viewport height)
      const heroHeight = window.innerHeight;
      const scrollY = window.scrollY;
      
      // Show buttons when scrolled past hero section
      setIsVisible(scrollY > heroHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('kontakt');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 sm:gap-3 transition-all duration-500 ${
        isVisible 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 translate-x-20 pointer-events-none'
      }`}
    >
      {/* Phone Button - Green */}
      <a
        href="tel:+4901726175571"
        className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-110 transition-all duration-300"
        aria-label="Anrufen"
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
        {/* Tooltip - hidden on mobile */}
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-black/90 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
          Jetzt anrufen
        </span>
      </a>

      {/* Message Button - White/Dark Design */}
      <button
        onClick={scrollToContact}
        className="group relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-black shadow-lg shadow-black/20 hover:bg-slate-100 hover:scale-110 transition-all duration-300"
        aria-label="Nachricht senden"
      >
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
        {/* Tooltip - hidden on mobile */}
        <span className="absolute right-full mr-3 px-3 py-1.5 bg-black/90 text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden sm:block">
          Kontakt aufnehmen
        </span>
      </button>
    </div>
  );
};

export default FloatingButtons;
