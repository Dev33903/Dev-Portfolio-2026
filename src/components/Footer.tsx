import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { LogoMark, UpworkLogo, FiverrLogo } from './SharedPrimitives';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#080808] py-12 text-center text-xs text-white/40">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <LogoMark className="w-6 h-6 text-white/50" />
          <span className="font-bold tracking-wider font-mono">Dev Pathak Workspace</span>
        </div>
        <div>
          © 2026 Dev Pathak · Ahmedabad, Gujarat. All Rights Reserved.
        </div>
        <div className="flex items-center gap-4 text-white/30 text-sm">
          <a href="https://github.com/Dev33903" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="GitHub"><Github className="w-4 h-4" /></a>
          <a href="https://www.linkedin.com/in/dev-pathak-346b0b28a/" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="LinkedIn"><Linkedin className="w-4 h-4" /></a>
          <a href="https://www.upwork.com/freelancers/~01b9d4325c011d37f3?mp_source=share" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="Upwork"><UpworkLogo className="w-4 h-4" /></a>
          <a href="https://www.fiverr.com/s/38BwgjY" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="Fiverr"><FiverrLogo className="w-4 h-4" /></a>
          <a href="mailto:devpathak2109@gmail.com" className="hover:text-white transition-colors" title="Email"><Mail className="w-4 h-4" /></a>
        </div>
      </div>
    </footer>
  );
}
