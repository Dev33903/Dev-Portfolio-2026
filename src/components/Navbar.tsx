import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { LogoMark, AppleButton } from './SharedPrimitives';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      id="navbar"
      className="relative z-50 border-b border-white/5 bg-[#0c0c0c]/40 backdrop-blur-md"
    >
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
        
        {/* Left: Branding Logo */}
        <a href="#" className="flex items-center gap-3" id="nav-logo">
          <LogoMark className="w-8 h-8 hover:opacity-80 transition-opacity" />
          <span className="font-bold tracking-tight text-white/90 text-sm hidden sm:inline-block">Dev Pathak</span>
        </a>

        {/* Center Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8" id="nav-links">
          {[
            { label: 'Interactive AI', target: '#inbox' },
            { label: 'Projects', target: '#projects-section' },
            { label: 'Triage & Approach', target: '#solutions' },
            { label: 'Contact', target: '#contact-form-section' }
          ].map((link, i) => (
            <motion.a
              key={link.label}
              href={link.target}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
              className="text-white/70 text-sm font-medium hover:text-white transition-colors relative group py-2"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Right Button (Desktop) */}
        <div className="hidden md:block">
          <AppleButton label="Hire Dev" />
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            id="mobile-menu-toggle"
            className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 bg-black/95 overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {[
                { label: 'Interactive AI', target: '#inbox' },
                { label: 'Projects', target: '#projects-section' },
                { label: 'Triage & Approach', target: '#solutions' },
                { label: 'Contact', target: '#contact-form-section' }
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.target}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white/80 text-base font-medium py-2 border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <AppleButton label="Hire Dev Pathak" full />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
