import React from 'react';
import { motion } from 'motion/react';
import { FadingVideo } from './FadingVideo';
import { BlurText } from './BlurText';
import { ArrowUpRight, PlayIcon, ClockIcon, GlobeIcon } from './Icons';

export const HeroSection: React.FC = () => {
  const containerVariants = {
    hidden: { filter: 'blur(10px)', opacity: 0, y: 20 },
    visible: (customDelay: number) => ({
      filter: 'blur(0px)',
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delay: customDelay,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <section 
      className="relative min-h-screen md:h-screen w-full bg-black overflow-hidden flex flex-col justify-between select-none"
      id="hero-section"
    >
      {/* Background video (120% width/height, top-aligned, centered horizontally) */}
      <div className="absolute inset-0 z-0 overflow-hidden" id="hero-bg-container">
        <FadingVideo
          src="https://github.com/zr16112871-pixel/kiko/raw/refs/heads/main/Video_1.mp4"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top"
          style={{ width: '120%', height: '120%' }}
        />
      </div>

      {/* Hero content & controls */}
      <div 
        className="relative z-10 flex-1 flex flex-col items-center justify-center pt-32 pb-12 px-4 text-center max-w-5xl mx-auto"
        id="hero-content"
      >
        {/* Badge - Delay 0.4s */}
        <motion.div
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="inline-flex items-center gap-2 p-1 rounded-full liquid-glass text-white max-w-full"
          id="hero-badge"
        >
          <span 
            className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider"
            id="hero-badge-pill"
          >
            New
          </span>
          <span 
            className="text-xs sm:text-sm font-medium text-white/90 pr-3 truncate"
            id="hero-badge-text"
          >
            Maiden Crewed Voyage to Mars Arrives 2026
          </span>
        </motion.div>

        {/* Headline - BlurText Word-by-Word animation */}
        <div className="mt-6 mb-4 max-w-3xl" id="hero-headline-container">
          <BlurText
            text="Venture Past Our Sky Across the Universe"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.85] tracking-[-3px] sm:tracking-[-4px]"
          />
        </div>

        {/* Subheading - Delay 0.8s */}
        <motion.p
          custom={0.8}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="mt-2 text-sm sm:text-base text-white/90 max-w-2xl font-body font-light leading-relaxed"
          id="hero-subheading"
        >
          Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering
          bring deep-space exploration within reach—secure and extraordinary.
        </motion.p>

        {/* CTAs - Delay 1.1s */}
        <motion.div
          custom={1.1}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-wrap items-center justify-center gap-6 mt-8"
          id="hero-ctas"
        >
          {/* Primary CTA: liquid-glass-strong to achieve premium heavy blue blur */}
          <button 
            className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white cursor-pointer hover:scale-105 active:scale-95 transition-all duration-200 flex items-center gap-2"
            id="hero-cta-primary"
          >
            Start Your Voyage
            <ArrowUpRight className="h-4.5 w-4.5 stroke-[2]" />
          </button>

          {/* Secondary CTA: Bare text link with filled Play icon */}
          <a
            href="#voyages"
            className="text-white text-sm font-medium flex items-center gap-2 hover:opacity-85 transition-opacity"
            id="hero-cta-secondary"
          >
            <span>View Liftoff</span>
            <span className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors">
              <PlayIcon className="h-3 w-3 text-white" />
            </span>
          </a>
        </motion.div>

        {/* Stats Row - Delay 1.3s */}
        <motion.div
          custom={1.3}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="flex flex-wrap justify-center gap-4 mt-12"
          id="hero-stats-row"
        >
          {/* Card 1 */}
          <div 
            className="liquid-glass p-5 w-[200px] sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between text-left h-[140px]"
            id="hero-stat-card-1"
          >
            <div className="text-white/80" id="hero-stat-card-1-icon">
              <ClockIcon />
            </div>
            <div className="mt-3" id="hero-stat-card-1-content">
              <div 
                className="font-heading italic text-white text-3xl sm:text-4xl tracking-[-1px] leading-none"
                id="hero-stat-card-1-number"
              >
                34.5 Min
              </div>
              <div 
                className="text-xs text-white/70 font-body font-light mt-1"
                id="hero-stat-card-1-label"
              >
                Average Videos Watch Time
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div 
            className="liquid-glass p-5 w-[200px] sm:w-[220px] rounded-[1.25rem] flex flex-col justify-between text-left h-[140px]"
            id="hero-stat-card-2"
          >
            <div className="text-white/80" id="hero-stat-card-2-icon">
              <GlobeIcon />
            </div>
            <div className="mt-3" id="hero-stat-card-2-content">
              <div 
                className="font-heading italic text-white text-3xl sm:text-4xl tracking-[-1px] leading-none"
                id="hero-stat-card-2-number"
              >
                2.8B+
              </div>
              <div 
                className="text-xs text-white/70 font-body font-light mt-1"
                id="hero-stat-card-2-label"
              >
                Users Across the Globe
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Partners - Delay 1.4s */}
      <motion.div
        custom={1.4}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative z-10 flex flex-col items-center gap-4 pb-12 px-4"
        id="hero-partners"
      >
        <div 
          className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium text-white/90"
          id="partners-badge"
        >
          Collaborating with top aerospace pioneers globally
        </div>
        
        <div 
          className="flex flex-wrap items-center justify-center gap-8 md:gap-16 font-heading italic text-white text-2xl md:text-3.5xl tracking-tight select-none mt-2"
          id="partners-names"
        >
          {['Aeon', 'Vela', 'Apex', 'Orbit', 'Zeno'].map((name, idx) => (
            <React.Fragment key={name}>
              <span className="hover:opacity-100 opacity-80 transition-opacity cursor-default">{name}</span>
              {idx < 4 && <span className="opacity-30 font-sans text-lg">&#183;</span>}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
