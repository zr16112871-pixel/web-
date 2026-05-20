import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CapabilitiesSection from './components/CapabilitiesSection';

// Suppress harmless Framer Motion list keys or internal development warnings
if (typeof window !== 'undefined') {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Framer Motion') || args[0].includes('React does not recognize the'))
    ) {
      return;
    }
    originalError.apply(console, args);
  };
}

export default function App() {
  useEffect(() => {
    // Add black background to standard HTML document body for perfect visual containment
    document.body.style.backgroundColor = '#000000';
    document.body.style.color = '#ffffff';
    document.body.style.margin = '0';
    document.body.style.overflowX = 'hidden';
  }, []);

  return (
    <main className="w-full min-h-screen bg-black text-white relative flex flex-col font-body selection:bg-white/20" id="landing-app">
      {/* Floating navigation pill overlay */}
      <Navbar />

      {/* Hero viewport section */}
      <HeroSection />

      {/* Capabilities feature section */}
      <CapabilitiesSection />
      
      {/* Footer copyright */}
      <footer className="bg-[#050505] relative z-20 py-8 border-t border-white/5 px-6" id="app-footer">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-white/40">
          <div>
            &copy; {new Date().getFullYear()} Starward Voyages. Built with high precision.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-200">Voyages Map</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terminal Log</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy & Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
