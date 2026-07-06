import React, { useState } from 'react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { 
  Bot, Sparkles, Send, Settings, Github, ExternalLink, 
  Cpu, Palette, Code2, Database, Globe, Archive, Briefcase, 
  GraduationCap, Mail, Phone, Linkedin 
} from 'lucide-react';
import { PROJECTS_DATA, EXPERIENCES_DATA } from '../constants/portfolioData';

// -------------------------------------------------------------
// TAB A: AI Recruiter Assistant
// -------------------------------------------------------------
interface AiTabProps {
  chatHistory: Array<{ sender: 'user' | 'ai', text: string }>;
  inputMessage: string;
  setInputMessage: (msg: string) => void;
  isAiLoading: boolean;
  thoughtLogs: string[];
  localApiKey: string;
  saveLocalApiKey: (key: string) => void;
  showKeyInput: boolean;
  setShowKeyInput: (show: boolean) => void;
  handleSendAiMessage: (customPrompt?: string, isFloating?: boolean) => void;
}

export function AiTab({
  chatHistory,
  inputMessage,
  setInputMessage,
  isAiLoading,
  thoughtLogs,
  localApiKey,
  saveLocalApiKey,
  showKeyInput,
  setShowKeyInput,
  handleSendAiMessage
}: AiTabProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      className="flex-1 flex flex-col h-full"
    >
      {/* Chat Toolbar */}
      <div className="h-11 border-b border-white/5 px-4 flex items-center justify-between bg-black/20">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-brand" />
          <span className="text-xs font-bold uppercase tracking-wider text-white/80 font-mono">
            Aura Engine · {localApiKey ? 'Client Call' : 'Server Call'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowKeyInput(!showKeyInput)}
            className={`text-[9px] font-mono px-2 py-0.5 rounded transition-all cursor-pointer ${
              localApiKey 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'bg-white/5 hover:bg-white/10 text-white/40 border border-white/5'
            }`}
            title="Click to configure API Key for direct static deployment"
          >
            {localApiKey ? '✓ Client Key Active' : '⚙ Export Settings'}
          </button>
        </div>
      </div>

      {showKeyInput && (
        <div className="p-4 bg-white/[0.02] border-b border-white/5 text-[11px] text-white/70 space-y-2">
          <p className="leading-relaxed">
            🚀 <strong>Netlify/Static Hosting Fallback:</strong> Traditional Express backends don't run on pure static hosting like Netlify. Aura is equipped with a direct-client-calling mode so your chatbot keeps working perfectly!
          </p>
          <div className="flex items-center gap-2 max-w-md">
            <input
              type="password"
              value={localApiKey}
              onChange={(e) => saveLocalApiKey(e.target.value)}
              placeholder="Enter your NVIDIA or Gemini API Key..."
              className="flex-1 bg-black/50 border border-white/10 rounded px-2 py-1 text-[11px] text-white placeholder-white/20 focus:outline-none focus:border-brand/50"
            />
            {localApiKey && (
              <button
                onClick={() => saveLocalApiKey('')}
                className="px-2 py-1 bg-red-500/15 text-red-400 rounded hover:bg-red-500/25 transition-colors cursor-pointer text-[10px]"
              >
                Clear
              </button>
            )}
          </div>
          <p className="text-[10px] text-white/35">
            The key is stored securely in your browser's local storage.
          </p>
        </div>
      )}

      {/* Chat Area */}
      <div className="flex-1 p-5 overflow-y-auto max-h-[380px] space-y-4 flex flex-col">
        {chatHistory.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div 
              className={`max-w-[85%] rounded-xl p-4 text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-brand/20 text-white border border-brand/20 ml-8'
                  : 'bg-white/[0.02] text-white/80 border border-white/5 mr-8'
              }`}
            >
              <div className="font-semibold mb-1 text-[10px] text-white/40 font-mono">
                {msg.sender === 'user' ? 'YOU (RECRUITER)' : 'AURA PORTFOLIO CO-PILOT'}
              </div>
              {msg.sender === 'user' ? (
                <p className="font-medium whitespace-pre-wrap">{msg.text}</p>
              ) : (
                <div className="text-white/90 leading-relaxed font-medium">
                  <ReactMarkdown
                    components={{
                      h3: ({ node, ...props }) => <h3 className="text-xs font-bold text-[#A4F4FD] mt-3 mb-1.5 uppercase tracking-wider font-mono border-b border-white/5 pb-1" {...props} />,
                      p: ({ node, ...props }) => <p className="mb-2 leading-relaxed" {...props} />,
                      ul: ({ node, ...props }) => <ul className="list-disc pl-4 space-y-1 mb-2 text-white/80" {...props} />,
                      ol: ({ node, ...props }) => <ol className="list-decimal pl-4 space-y-1 mb-2 text-white/80" {...props} />,
                      li: ({ node, ...props }) => <li className="pl-0.5" {...props} />,
                      strong: ({ node, ...props }) => <strong className="text-[#A4F4FD] font-bold" {...props} />,
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Thinking Simulator logs */}
        {isAiLoading && (
          <div className="flex justify-start">
            <div className="bg-white/[0.01] border border-white/5 rounded-xl p-4 mr-8 w-full max-w-xl space-y-3">
              <div className="flex items-center gap-2 text-brand">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#A4F4FD]">
                  Aura High-Thinking system streaming...
                </span>
              </div>
              <div className="space-y-1.5 pl-3.5 border-l border-white/5 text-[10px] font-mono text-white/40">
                {thoughtLogs.map((log, lIdx) => (
                  <motion.div 
                    key={lIdx}
                    initial={{ opacity: 0, x: -3 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {log}
                  </motion.div>
                ))}
              </div>
              <div className="space-y-1 pt-1.5 animate-pulse">
                <div className="h-2 bg-white/10 rounded w-full" />
                <div className="h-2 bg-white/10 rounded w-5/6" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions Grid */}
      <div className="px-5 py-3 border-t border-white/5 bg-black/20">
        <div className="text-[9px] font-bold text-white/30 uppercase tracking-wider mb-2">
          Suggested Evaluation Inquiries
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            "Why should we hire Dev Pathak?",
            "Tell me about his 'EcoHubb' project.",
            "What are his design competencies?",
            "Draft a screening interview question."
          ].map((sug) => (
            <button
              key={sug}
              onClick={() => handleSendAiMessage(sug)}
              disabled={isAiLoading}
              className="text-[11px] bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 rounded-full px-3.5 py-1.5 transition-colors cursor-pointer text-left disabled:opacity-50"
            >
              {sug}
            </button>
          ))}
        </div>
      </div>

      {/* Input message form */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendAiMessage();
        }}
        className="p-3 border-t border-white/5 bg-black/40 flex items-center gap-2"
      >
        <input 
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Ask about Dev's technical expertise, projects, availability, or experience..."
          className="flex-1 bg-white/[0.03] border border-white/5 rounded-lg px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/10 transition-all font-medium"
        />
        <button 
          type="submit"
          disabled={isAiLoading || !inputMessage.trim()}
          className="w-10 h-10 rounded-lg bg-white text-black flex items-center justify-center cursor-pointer hover:bg-white/90 active:scale-95 transition-all disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </motion.div>
  );
}

// -------------------------------------------------------------
// TAB B: Projects Matrix
// -------------------------------------------------------------
export function ProjectsTab() {
  const [activeProjectId, setActiveProjectId] = useState<string>('proj-1');
  const activeProject = PROJECTS_DATA.find(p => p.id === activeProjectId) || PROJECTS_DATA[0];

  return (
    <motion.div 
      key="projects-tab"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex-1 flex flex-col h-full"
    >
      <div className="grid grid-cols-12 h-full flex-1">
        {/* Left: Project List (col-span-5) */}
        <div className="col-span-12 md:col-span-5 border-b md:border-b-0 md:border-r border-white/5 overflow-y-auto max-h-[240px] md:max-h-[500px] divide-y divide-white/5">
          <div className="p-3 text-[10px] font-bold text-white/30 uppercase tracking-widest font-mono">
            Directory: ~/projects
          </div>
          {PROJECTS_DATA.map((proj) => {
            const isActive = activeProjectId === proj.id;
            return (
              <button
                key={proj.id}
                onClick={() => {
                  setActiveProjectId(proj.id);
                  if (window.innerWidth < 768) {
                    const el = document.getElementById('project-reader-detail');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                  }
                }}
                className={`w-full p-4 text-left transition-all relative flex flex-col gap-1 cursor-pointer ${
                  isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.01]'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 inset-y-0 w-1 bg-[#00d2ff]" />
                )}
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-white">{proj.title}</h3>
                  <span 
                    className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider"
                    style={{ backgroundColor: `${proj.tagColor}15`, color: proj.tagColor }}
                  >
                    {proj.tag}
                  </span>
                </div>
                <p className="text-[11px] text-white/40 line-clamp-1">{proj.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Right: Project Reader Detail (col-span-7) */}
        <div id="project-reader-detail" className="col-span-12 md:col-span-7 p-5 sm:p-6 flex flex-col justify-between overflow-y-auto max-h-[500px]">
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-white">{activeProject.title}</h2>
                <p className="text-xs text-white/40 font-medium mt-1">{activeProject.subtitle}</p>
              </div>
              <span 
                className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider"
                style={{ backgroundColor: `${activeProject.tagColor}15`, color: activeProject.tagColor }}
              >
                {activeProject.tag}
              </span>
            </div>

            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl mb-4 text-xs font-mono text-white/70">
              <div className="text-[10px] text-brand uppercase font-bold mb-1.5">Role</div>
              {activeProject.role}
            </div>

            <div className="space-y-3 mb-6">
              {activeProject.extendedDescription.map((p, idx) => (
                <p key={idx} className="text-xs text-white/70 leading-relaxed font-medium pl-3 border-l border-[#00d2ff]/30">
                  {p}
                </p>
              ))}
            </div>

            {/* Tech Stack Pills */}
            <div>
              <div className="text-[10px] text-white/30 uppercase font-bold mb-2.5 tracking-wider font-mono">Built With</div>
              <div className="flex flex-wrap gap-2">
                {activeProject.techStack.map((tech) => (
                  <span 
                    key={tech}
                    className="text-[10px] bg-white/5 border border-white/5 text-white/80 px-2.5 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* GitHub Project link */}
          <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
            <span className="text-[10px] text-white/30 font-mono">Source secure pipeline active</span>
            <a 
              href={activeProject.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs bg-white text-black font-semibold px-4 py-2 rounded-md hover:bg-white/90 active:scale-95 transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>View Source</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// -------------------------------------------------------------
// TAB C: Technical Skills
// -------------------------------------------------------------
export function SkillsTab() {
  return (
    <motion.div 
      key="skills-tab"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex-1 p-6 overflow-y-auto max-h-[500px]"
    >
      <div className="flex items-center gap-2 mb-6">
        <Cpu className="w-5 h-5 text-brand" />
        <h2 className="text-base font-bold uppercase tracking-wider font-mono">Technical Skill Matrix</h2>
      </div>

      <motion.div 
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.06 }
          }
        }}
        initial="hidden"
        animate="show"
        className="grid md:grid-cols-2 gap-6"
      >
        {[
          { 
            category: 'Design', 
            icon: Palette, 
            color: 'text-purple-400',
            skills: ['Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW', 'Figma', 'Canva'] 
          },
          { 
            category: 'Frontend', 
            icon: Code2, 
            color: 'text-blue-400',
            skills: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript (ES6)'] 
          },
          { 
            category: 'Backend', 
            icon: Database, 
            color: 'text-emerald-400',
            skills: ['PHP', 'MySQL', 'Laravel (Basic)', 'REST APIs'] 
          },
          { 
            category: 'Languages', 
            icon: Globe, 
            color: 'text-amber-400',
            skills: ['Java', 'Python', 'JavaScript'] 
          },
          { 
            category: 'AI Tools', 
            icon: Bot, 
            color: 'text-[#A4F4FD]',
            skills: ['Claude AI', 'ChatGPT', 'Cursor AI', 'GitHub Copilot'] 
          },
          { 
            category: 'Dev Tools', 
            icon: Archive, 
            color: 'text-rose-400',
            skills: ['Git', 'GitHub', 'VS Code', 'Netlify', 'WordPress'] 
          },
        ].map((cat) => {
          const IconComponent = cat.icon;
          return (
            <motion.div 
              key={cat.category} 
              variants={{
                hidden: { opacity: 0, y: 15, scale: 0.98 },
                show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 22 } }
              }}
              whileHover={{ 
                y: -4, 
                borderColor: "rgba(255,255,255,0.12)", 
                backgroundColor: "rgba(255,255,255,0.02)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.3)" 
              }}
              className="liquid-glass border border-white/5 rounded-xl p-4 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-3.5">
                <IconComponent className={`w-4 h-4 ${cat.color}`} />
                <h3 className="text-xs font-bold text-white/95 uppercase tracking-wide font-mono">{cat.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((s) => (
                  <motion.span 
                    key={s}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.12)' }}
                    className="text-[11px] font-medium bg-white/5 border border-white/5 text-white/70 px-2.5 py-1.5 rounded-lg hover:text-white transition-all cursor-default"
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}

// -------------------------------------------------------------
// TAB D: Work Experience
// -------------------------------------------------------------
export function TimelineTab() {
  return (
    <motion.div 
      key="timeline-tab"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex-1 p-6 overflow-y-auto max-h-[500px]"
    >
      <div className="flex items-center gap-2 mb-6">
        <Briefcase className="w-5 h-5 text-brand" />
        <h2 className="text-base font-bold uppercase tracking-wider font-mono">Professional Timeline</h2>
      </div>

      <motion.div 
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
        initial="hidden"
        animate="show"
        className="relative border-l border-white/5 pl-4 ml-2 space-y-8"
      >
        {EXPERIENCES_DATA.map((exp, index) => (
          <motion.div 
            key={index}
            variants={{
              hidden: { opacity: 0, x: -15 },
              show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 260, damping: 20 } }
            }}
            whileHover={{ x: 3 }}
            className="relative transition-all duration-250 group"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-brand ring-4 ring-[#0c0c0c] group-hover:scale-125 transition-transform" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
              <div>
                <h3 className="text-xs font-bold text-white group-hover:text-brand transition-colors">{exp.role}</h3>
                <p className="text-[11px] text-brand font-semibold mt-0.5">{exp.company}</p>
              </div>
              <span className="text-[10px] text-white/30 font-mono mt-1 sm:mt-0">{exp.duration}</span>
            </div>

            <ul className="space-y-1.5 mb-3">
              {exp.description.map((desc, dIdx) => (
                <li key={dIdx} className="text-xs text-white/60 font-medium leading-relaxed list-disc list-inside">
                  {desc}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {exp.skillsUsed.map((sk) => (
                <span key={sk} className="text-[9px] bg-white/5 text-white/50 px-2 py-0.5 rounded uppercase tracking-wider font-mono">
                  {sk}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

// -------------------------------------------------------------
// TAB E: Credentials & Bio
// -------------------------------------------------------------
export function BioTab() {
  return (
    <motion.div 
      key="bio-tab"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex-1 p-6 overflow-y-auto max-h-[500px] space-y-6"
    >
      <div className="flex items-center gap-2 mb-2">
        <GraduationCap className="w-5 h-5 text-brand" />
        <h2 className="text-base font-bold uppercase tracking-wider font-mono">Professional Overview</h2>
      </div>

      {/* Summary Card */}
      <div className="liquid-glass border border-white/10 rounded-xl p-4 bg-white/[0.01]">
        <div className="text-[9px] text-[#A4F4FD] uppercase font-mono font-bold mb-2">Professional Summary</div>
        <p className="text-xs text-white/80 leading-relaxed font-medium">
          BCA final-year student and freelance developer/designer with hands-on experience in full-stack web development, graphic design, and AI-powered product building. Skilled at delivering end-to-end digital solutions from wireframe to deployment. Creator of EcoHubb, Pixel AI, and Pulse Clinic. Actively seeking full-time or internship opportunities.
        </p>
      </div>

      {/* Education Card */}
      <div className="liquid-glass border border-white/5 rounded-xl p-4">
        <div className="text-[9px] text-[#00d2ff] uppercase font-mono font-bold mb-2">Academic Institution</div>
        <h3 className="text-xs font-bold text-white">Bachelor of Computer Applications (BCA)</h3>
        <p className="text-[11px] text-white/60 font-medium mt-1">Khyati School of Computer Application</p>
        <p className="text-[10px] text-white/30 font-mono mt-0.5">Duration: 2022 – 2025 (Final Year)</p>
      </div>

      {/* Info Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="liquid-glass border border-white/5 rounded-xl p-4 space-y-3">
          <div className="text-[9px] text-brand uppercase font-mono font-bold">Languages Spoken</div>
          <div className="flex flex-col gap-1 text-xs text-white/70 font-medium">
            <span>• Hindi</span>
            <span>• English</span>
            <span>• Gujarati</span>
          </div>
        </div>

        <div className="liquid-glass border border-white/5 rounded-xl p-4 space-y-3">
          <div className="text-[9px] text-brand uppercase font-mono font-bold">Freelance Contracts</div>
          <div className="flex flex-col gap-2 text-xs text-white/70 font-medium">
            <a 
              href="https://www.upwork.com/freelancers/~01b9d4325c011d37f3?mp_source=share" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-white transition-colors flex items-center justify-between group"
            >
              <span>• Upwork Profile</span>
              <ExternalLink className="w-3 h-3 text-brand opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>
            <a 
              href="https://www.fiverr.com/s/38BwgjY" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-white transition-colors flex items-center justify-between group"
            >
              <span>• Fiverr Gigs</span>
              <ExternalLink className="w-3 h-3 text-brand opacity-60 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>
      </div>

      {/* Contact Details */}
      <div className="liquid-glass border border-white/5 rounded-xl p-4">
        <div className="text-[9px] text-[#A4F4FD] uppercase font-mono font-bold mb-3">Direct Secure Information</div>
        <div className="grid sm:grid-cols-2 gap-3 text-xs text-white/60 font-medium">
          <a href="mailto:devpathak2109@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors group">
            <Mail className="w-3.5 h-3.5 text-white/30 group-hover:text-brand transition-colors" />
            <span>devpathak2109@gmail.com</span>
          </a>
          <a href="tel:+917202965825" className="flex items-center gap-2 hover:text-white transition-colors group">
            <Phone className="w-3.5 h-3.5 text-white/30 group-hover:text-brand transition-colors" />
            <span>+91 72029-65825</span>
          </a>
          <a href="https://github.com/Dev33903" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors group">
            <Github className="w-3.5 h-3.5 text-white/30 group-hover:text-brand transition-colors" />
            <span>github.com/Dev33903</span>
          </a>
          <a href="https://www.linkedin.com/in/dev-pathak-346b0b28a/" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-white transition-colors group">
            <Linkedin className="w-3.5 h-3.5 text-white/30 group-hover:text-brand transition-colors" />
            <span>linkedin.com/in/dev-pathak-346b0b28a</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
