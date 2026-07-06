import React from 'react';
import { motion } from 'motion/react';
import { SectionEyebrow } from './SharedPrimitives';

export function DesignApproach() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-20 md:py-28" id="solutions">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        
        {/* Left: Copy details */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col"
        >
          <SectionEyebrow label="Development Triage" tag="Full-Stack" />
          <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-tight leading-[1.05] text-white">
            Sprinting from canvas<br />
            <span className="text-white/40">to highly optimized live code.</span>
          </h2>
          <p className="mt-6 text-white/60 text-sm md:text-base leading-[1.6] max-w-md font-medium">
            Because Dev maintains comprehensive skills in vectors, user experience, database normalization, and full-stack API pipelines, he can execute the entire cycle without design loss. No intermediaries, no visual compromises.
          </p>

          {/* Feature pill badges */}
          <div className="mt-8 flex flex-wrap gap-2.5 max-w-md">
            {["Wireframing & Vectors", "API Pipeline Engineering", "Database Schema Optimization", "Speed-to-Production Cycles"].map((chip) => (
              <span 
                key={chip}
                className="text-xs text-white/70 px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm shadow-sm"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: Glass card */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="liquid-glass rounded-2xl p-5 border border-white/10 shadow-xl"
          id="triage-card"
        >
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="text-xs font-semibold text-white/70">Aura Suite · High-Precision Milestones</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-ping" />
          </div>

          {/* Sub-cards */}
          <div className="space-y-3">
            {[
              { 
                title: "1. Visual Canvas Design", 
                color: "#ffffff", 
                items: ["Adobe Photoshop creatives, custom vector logos in Illustrator", "High-fidelity Figma mockups mapping structural grids"] 
              },
              { 
                title: "2. Front-End Interaction", 
                color: "#e5e5e5", 
                items: ["Slicing designs into clean semantic HTML5 & CSS3 layouts", "Modern React implementations with beautiful Framer Motion controls"] 
              },
              { 
                title: "3. Back-End Orchestration", 
                color: "#a3a3a3", 
                items: ["Stretching robust PHP backend frameworks (Laravel)", "MySQL database administration and REST API contract designs"] 
              },
              { 
                title: "4. Deployment & Operations", 
                color: "#525252", 
                items: ["Immediate deployment via Netlify, Git, and custom webservers", "Automated pipelines with zero cold-starts"] 
              },
            ].map((subCard) => (
              <div 
                key={subCard.title} 
                className="liquid-glass rounded-lg p-3.5 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: subCard.color }} />
                  <span className="text-[11px] font-bold tracking-wide uppercase text-white/90" style={{ color: subCard.color }}>
                    {subCard.title}
                  </span>
                </div>
                <div className="space-y-1 pl-4 border-l border-white/5">
                  {subCard.items.map((item, i) => (
                    <p key={i} className="text-xs text-white/60 font-medium">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
