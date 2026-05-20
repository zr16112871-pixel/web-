import React from 'react';
import { ArrowUpRight } from './Icons';

export const Navbar: React.FC = () => {
  return (
    <nav
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-7xl z-50 flex items-center justify-between"
      id="nav-bar"
    >
      {/* Left: 48x48 liquid-glass circle */}
      <div 
        className="w-12 h-12 flex items-center justify-center rounded-full liquid-glass text-white font-heading italic text-2xl select-none"
        id="nav-logo"
      >
        a
      </div>

      {/* Center (desktop only / flexible pill matching design spec): liquid-glass pill */}
      <div 
        className="hidden md:flex items-center gap-1.5 p-1.5 rounded-full liquid-glass"
        id="nav-center-pill"
      >
        {['Home', 'Voyages', 'Worlds', 'Innovation', 'Plan Launch'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(' ', '-')}`}
            className="px-3 py-2 text-sm font-medium text-white/95 font-body transition-colors duration-200 hover:text-white/70"
            id={`nav-link-${link.replace(' ', '-').toLowerCase()}`}
          >
            {link}
          </a>
        ))}
        
        {/* Followed immediately by the white pill button */}
        <button 
          className="bg-white text-black px-4 py-2 text-sm font-medium rounded-full cursor-pointer hover:bg-neutral-100 transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ml-1.5 shadow-sm active:scale-95"
          id="nav-cta-claim"
        >
          Claim a Spot
          <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
        </button>
      </div>

      {/* Right: 48x48 invisible spacer to balance logo */}
      <div 
        className="w-12 h-12 pointer-events-none opacity-0"
        aria-hidden="true"
        id="nav-spacer"
      />
    </nav>
  );
};

export default Navbar;
