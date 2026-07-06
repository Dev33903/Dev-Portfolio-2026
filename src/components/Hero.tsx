import React from 'react';
import { motion } from 'motion/react';
import { AppleButton, SectionEyebrow, gradientStyle } from './SharedPrimitives';

export function Hero() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 pt-16 md:pt-28 pb-20 text-center flex flex-col items-center">
      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <SectionEyebrow label="AI-Powered Builder" tag="BCA Final-Year" />
      </motion.div>

      {/* Cinematic headline */}
      <motion.h1 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tight leading-[1.0] max-w-4xl px-2"
        id="hero-heading"
      >
        Dev Pathak.<br />
        <span className="animate-shiny select-none inline-block pb-2" style={gradientStyle}>
          Full Stack Developer
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-8 text-white/60 max-w-2xl text-sm sm:text-base md:text-lg leading-[1.6] px-4"
        id="hero-subtitle"
      >
        A final-year BCA student and elite product builder specialized in fusing graphic design mastery (Photoshop, Illustrator) with modern full-stack systems (Laravel, PHP, React) and deep API integrations.
      </motion.p>

      {/* Call to action buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="mt-10 flex flex-col items-center gap-3 w-full px-4"
        id="hero-cta"
      >
        <AppleButton label="Evaluate My Experience" onClick={() => {
          const inboxSec = document.getElementById('inbox');
          if (inboxSec) inboxSec.scrollIntoView({ behavior: 'smooth' });
        }} />
        <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-white/40 text-center leading-relaxed max-w-md">
          Ahmedabad, Gujarat <span className="hidden sm:inline-block mx-1">|</span> <br className="sm:hidden" /> devpathak2109@gmail.com <span className="hidden sm:inline-block mx-1">|</span> <br className="sm:hidden" /> +91 72029-65825
        </p>
      </motion.div>
    </section>
  );
}
