import React from 'react';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';
import { AppleLogo } from './SharedPrimitives';

interface MacOsMenuBarProps {
  setActiveTab: (tab: 'ai' | 'projects' | 'skills' | 'timeline' | 'bio') => void;
  currentTime: string;
}

export function MacOsMenuBar({ setActiveTab, currentTime }: MacOsMenuBarProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.9, duration: 0.8 }}
      id="macos-menubar"
      className="relative z-20 w-full h-10 bg-black/40 backdrop-blur-md border-t border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between text-xs text-white/85">
        
        {/* Left menus */}
        <div className="flex items-center gap-5">
          <AppleLogo className="w-3.5 h-3.5 text-white/90 cursor-pointer hover:text-white" />
          <span className="font-bold cursor-pointer hover:text-white">Workspace</span>
          {[
            { label: 'Code', onClick: () => { setActiveTab('projects'); document.getElementById('inbox')?.scrollIntoView({ behavior: 'smooth' }); } },
            { label: 'Design', onClick: () => { setActiveTab('skills'); document.getElementById('inbox')?.scrollIntoView({ behavior: 'smooth' }); } },
            { label: 'AI-Tools', onClick: () => { setActiveTab('ai'); document.getElementById('inbox')?.scrollIntoView({ behavior: 'smooth' }); } },
            { label: 'Bio', onClick: () => { setActiveTab('bio'); document.getElementById('inbox')?.scrollIntoView({ behavior: 'smooth' }); } },
            { label: 'Connect', onClick: () => { document.getElementById('contact-form-section')?.scrollIntoView({ behavior: 'smooth' }); } }
          ].map((menu, i) => (
            <span 
              key={menu.label} 
              onClick={menu.onClick}
              className={`cursor-pointer hover:text-white transition-colors text-white/60 ${
                i > 2 ? 'hidden sm:inline' : ''
              } ${
                i > 3 ? 'hidden md:inline' : ''
              }`}
            >
              {menu.label}
            </span>
          ))}
        </div>

        {/* Right items */}
        <div className="flex items-center gap-4 text-white/50">
          <Search className="w-3.5 h-3.5 text-white/60 hover:text-white cursor-pointer" />
          <span className="font-mono text-[11px] tracking-tight">{currentTime}</span>
        </div>
      </div>
    </motion.div>
  );
}
