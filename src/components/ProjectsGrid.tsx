import React from 'react';
import { motion } from 'motion/react';
import { Github } from 'lucide-react';
import { PROJECTS_DATA } from '../constants/portfolioData';
import { SectionEyebrow } from './SharedPrimitives';

export function ProjectsGrid() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-12" id="projects-section">
      <div className="flex flex-col items-center text-center mb-16">
        <SectionEyebrow label="Featured Projects" tag="Built" />
        <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-[1.0] text-white">
          High-Performance Products
        </h2>
        <p className="mt-4 text-white/50 text-xs md:text-sm max-w-lg">
          A precise selection of full-featured platforms demonstrating robust database engines, modern API streaming, and responsive styling.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS_DATA.map((proj, idx) => (
          <motion.div 
            key={proj.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ 
              y: -8, 
              scale: 1.015,
              borderColor: `${proj.tagColor}50`,
              boxShadow: `0 20px 45px rgba(0,0,0,0.6), 0 0 25px ${proj.tagColor}15`
            }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              delay: idx * 0.1
            }}
            className="c3-card c3-card-pro bg-black/60 p-6 rounded-3xl border border-white/5 flex flex-col justify-between transition-colors duration-300"
            style={{ minHeight: 'auto' }}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span 
                  className="text-[9px] font-bold tracking-widest uppercase font-mono px-2 py-0.5 rounded"
                  style={{ backgroundColor: `${proj.tagColor}15`, color: proj.tagColor }}
                >
                  {proj.tag}
                </span>
                <motion.a 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  href={proj.githubUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </motion.a>
              </div>

              <h3 className="text-xl font-extrabold text-white">{proj.title}</h3>
              <h4 className="text-xs text-white/40 font-semibold mt-1 mb-3">{proj.subtitle}</h4>
              <p className="text-xs text-white/60 leading-relaxed font-medium mb-6">
                {proj.description}
              </p>

              <div className="space-y-1 pl-4 border-l border-white/5 mb-6">
                {proj.extendedDescription.slice(0, 2).map((desc, i) => (
                  <p key={i} className="text-[11px] text-white/50 font-medium">
                    {desc}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5">
                {proj.techStack.map((tech) => (
                  <span 
                    key={tech} 
                    className="text-[9px] font-bold tracking-wide uppercase font-mono bg-white/[0.03] border border-white/5 text-white/40 px-2 py-0.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
