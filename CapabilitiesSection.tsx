import React from 'react';
import { motion } from 'motion/react';
import { FadingVideo } from './FadingVideo';
import { AISceneryIcon, BatchProductionIcon, SmartLightingIcon } from './Icons';

export const CapabilitiesSection: React.FC = () => {
  const cardData = [
    {
      id: 'ai-scenery',
      icon: <AISceneryIcon className="h-6 w-6 text-white" />,
      tags: ['Natural Context', 'Photo Realism', 'Infinite Settings', 'Eco-Vibe'],
      title: 'AI Scenery',
      body: 'AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.',
    },
    {
      id: 'batch-production',
      icon: <BatchProductionIcon className="h-6 w-6 text-white" />,
      tags: ['Scale Fast', 'Visual Consistency', 'Time Saver', 'Ready to Post'],
      title: 'Batch Production',
      body: 'Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.',
    },
    {
      id: 'smart-lighting',
      icon: <SmartLightingIcon className="h-6 w-6 text-white" />,
      tags: ['Ray Tracing', 'Physical Shadows', 'Studio Quality', 'Sunlight Sync'],
      title: 'Smart Lighting',
      body: 'Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.',
    },
  ];

  // Motion container and item reveal rules
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(5px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      className="relative min-h-screen w-full bg-black overflow-hidden select-none"
      id="worlds"
    >
      {/* Background video (full-bleed, no 120% scale) */}
      <div className="absolute inset-0 z-0 overflow-hidden" id="capabilities-bg-container">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Content layout holding: Header -> Cards container */}
      <div 
        className="relative z-10 px-6 sm:px-12 md:px-16 lg:px-20 pt-28 sm:pt-36 pb-20 flex flex-col justify-between min-h-screen max-w-7xl mx-auto"
        id="capabilities-content"
      >
        {/* Header - Kicker & Title */}
        <motion.div
          initial={{ opacity: 0, x: -20, filter: 'blur(5px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-auto flex flex-col text-left"
          id="capabilities-header"
        >
          <span 
            className="text-xs sm:text-sm font-bold font-body text-white/50 tracking-wider uppercase mb-3"
            id="capabilities-kicker"
          >
            // Capabilities
          </span>
          <h2 
            className="font-heading italic text-white text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[0.85] tracking-[-2px] sm:tracking-[-3px] max-w-xl"
            id="capabilities-heading"
          >
            Production
            <br />
            evolved
          </h2>
        </motion.div>

        {/* Three Cards container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full"
          id="capabilities-cards-grid"
        >
          {cardData.map((card, i) => (
            <motion.div
              key={card.id}
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                transition: { duration: 0.2 }
              }}
              className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between"
              id={`capability-card-${card.id}`}
            >
              {/* Top row of card (icon + small tags) */}
              <div className="flex items-start justify-between gap-4" id={`card-top-${card.id}`}>
                {/* 44x44 nested liquid-glass square */}
                <div 
                  className="w-11 h-11 rounded-[0.75rem] flex items-center justify-center liquid-glass shrink-0 text-white"
                  id={`card-icon-container-${card.id}`}
                >
                  {card.icon}
                </div>

                {/* Tag pill capsules */}
                <div 
                  className="flex flex-wrap justify-end gap-1.5 max-w-[75%]"
                  id={`card-tags-container-${card.id}`}
                >
                  {card.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="liquid-glass rounded-full px-2.5 py-1 text-[10px] text-white/80 font-body tracking-wide font-light whitespace-nowrap"
                      id={`card-${card.id}-tag-${tagIndex}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Middle space */}
              <div className="flex-1" />

              {/* Bottom of the card */}
              <div className="mt-8 text-left" id={`card-footer-${card.id}`}>
                <h3 
                  className="font-heading italic text-white text-3xl sm:text-3.5xl tracking-[-1px] leading-none"
                  id={`card-title-${card.id}`}
                >
                  {card.title}
                </h3>
                <p 
                  className="mt-3 text-xs sm:text-sm text-white/80 font-body font-light leading-snug max-w-[32ch]"
                  id={`card-body-${card.id}`}
                >
                  {card.body}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
