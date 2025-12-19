import React from 'react';
import Hero from '../components/Hero';
import Philosophy from '../components/Philosophy';
import Services from '../components/Services';
import Team from '../components/Team';
import CallBanner from '../components/CallBanner';
import FAQ from '../components/FAQ';
import IntroSection from '../components/IntroSection';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <Philosophy />
      <Team />
      <Services />
      <CallBanner />
      <IntroSection />
      <FAQ />
      <Testimonials />
      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <Contact />
    </main>
  );
};

export default HomePage;
