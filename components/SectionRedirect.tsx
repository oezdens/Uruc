import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// Maps URL paths to section IDs
const sectionMap: Record<string, string> = {
  '/Startseite': 'hero',
  '/startseite': 'hero',
  '/gutachten-und-leistungen': 'gutachten-und-leistungen',
  '/leistungen': 'gutachten-und-leistungen',
  '/ueber-uns': 'ueber-uns',
  '/unsere-expertise': 'unsere-expertise',
  '/ihre-vorteile': 'ihre-vorteile',
  '/faq': 'faq',
  '/kontakt': 'kontakt',
};

const SectionRedirect = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    const sectionId = sectionMap[pathname];
    
    if (sectionId) {
      // Navigate to home page first
      navigate('/', { replace: true });
      
      // Then scroll to the section after a short delay
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          // Update URL to show the section path
          window.history.replaceState(null, '', pathname);
        }
      }, 100);
    } else {
      // Unknown path - just go to homepage
      navigate('/', { replace: true });
    }
  }, [pathname, navigate]);

  return null;
};

export default SectionRedirect;
