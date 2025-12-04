import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Services from './components/Services'; // Reemplaza a Portfolio
import Process from './components/Process';
import SEOPerformance from './components/SEOPerformance';
import SocialProof from './components/SocialProof';
import ValueProposition from './components/ValueProposition';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden font-inter">
      <Navbar />
      <main>
        <HeroSection />
        <Services />
        <ValueProposition />
        <SEOPerformance />
        <Process />
        <SocialProof />
        <ContactForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;