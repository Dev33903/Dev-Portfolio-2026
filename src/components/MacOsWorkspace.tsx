import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Code2, Cpu, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { PROJECTS_DATA, EXPERIENCES_DATA } from '../constants/portfolioData';
import { AiTab, ProjectsTab, SkillsTab, TimelineTab, BioTab } from './WorkspaceTabs';

interface MacOsWorkspaceProps {
  activeTab: 'ai' | 'projects' | 'skills' | 'timeline' | 'bio';
  setActiveTab: (tab: 'ai' | 'projects' | 'skills' | 'timeline' | 'bio') => void;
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

export function MacOsWorkspace({
  activeTab,
  setActiveTab,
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
}: MacOsWorkspaceProps) {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-16 md:py-24" id="inbox">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl shadow-2xl shadow-black/80"
        id="inbox-window"
      >
        {/* Window Header Title Bar */}
        <div className="h-11 bg-black/40 border-b border-white/5 px-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] block border border-black/10 hover:opacity-80 cursor-pointer" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] block border border-black/10 hover:opacity-80 cursor-pointer" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] block border border-black/10 hover:opacity-80 cursor-pointer" />
          </div>
          <div className="text-[11px] font-medium text-white/40 tracking-wider uppercase font-mono flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand" />
            Aura Hub — dev@workspace:~/portfolio
          </div>
          <div className="w-12" />
        </div>

        {/* Window Body Grid */}
        <div className="grid grid-cols-12 min-h-[580px]">
          
          {/* Sidebar */}
          <div className="col-span-12 md:col-span-3 border-b md:border-b-0 md:border-r border-white/5 bg-black/30 p-4 flex flex-col justify-between" id="inbox-sidebar">
            <div>
              <button 
                onClick={() => setActiveTab('ai')}
                id="compose-with-aura-btn"
                className={`w-full group inline-flex items-center justify-center gap-2 rounded-lg text-xs font-semibold px-3 py-2.5 transition-all cursor-pointer shadow-md ${
                  activeTab === 'ai' 
                    ? 'bg-white text-black hover:bg-white/90' 
                    : 'bg-white/10 text-white hover:bg-white/15'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-brand animate-pulse fill-brand/10" />
                <span>AI Recopilot Assistant</span>
              </button>

              <div className="mt-4 md:mt-6 grid grid-cols-2 md:flex md:flex-col gap-2 text-[11px]">
                {[
                  { id: 'projects', label: 'Projects Matrix', icon: Code2, count: PROJECTS_DATA.length },
                  { id: 'skills', label: 'Technical Skills', icon: Cpu },
                  { id: 'timeline', label: 'Work Experience', icon: Briefcase, count: EXPERIENCES_DATA.length },
                  { id: 'bio', label: 'Credentials & Info', icon: GraduationCap },
                ].map((folder) => {
                  const IconComp = folder.icon;
                  const isActive = activeTab === folder.id;
                  return (
                    <button
                      key={folder.id}
                      onClick={() => setActiveTab(folder.id as any)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md font-medium text-left transition-colors cursor-pointer ${
                        isActive 
                          ? 'bg-white/10 text-white' 
                          : 'text-white/60 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#00d2ff]' : ''}`} />
                        <span>{folder.label}</span>
                      </div>
                      {folder.count && (
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold ${
                          isActive ? 'bg-[#00d2ff]/20 text-[#00d2ff]' : 'bg-white/10 text-white/50'
                        }`}>
                          {folder.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 md:mt-auto pt-4 border-t border-white/5">
              <div className="text-[9px] font-bold tracking-wider text-white/30 uppercase mb-2 px-1 hidden md:block">
                Availability
              </div>
              <div className="flex flex-row md:flex-col flex-wrap gap-x-4 gap-y-2 px-1 text-[11px] justify-between md:justify-start">
                <div className="flex items-center gap-2 text-white/60">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Immediate Joiner</span>
                </div>
                <div className="flex items-center gap-2 text-white/40">
                  <MapPin className="w-3.5 h-3.5 text-white/30" />
                  <span>Ahmedabad, Gujarat</span>
                </div>
              </div>
            </div>
          </div>

          {/* Content Pane */}
          <div className="col-span-12 md:col-span-9 flex flex-col bg-black/10 min-h-[500px]">
            <AnimatePresence mode="wait">
              {activeTab === 'ai' && (
                <AiTab 
                  chatHistory={chatHistory}
                  inputMessage={inputMessage}
                  setInputMessage={setInputMessage}
                  isAiLoading={isAiLoading}
                  thoughtLogs={thoughtLogs}
                  localApiKey={localApiKey}
                  saveLocalApiKey={saveLocalApiKey}
                  showKeyInput={showKeyInput}
                  setShowKeyInput={setShowKeyInput}
                  handleSendAiMessage={handleSendAiMessage}
                />
              )}
              {activeTab === 'projects' && <ProjectsTab />}
              {activeTab === 'skills' && <SkillsTab />}
              {activeTab === 'timeline' && <TimelineTab />}
              {activeTab === 'bio' && <BioTab />}
            </AnimatePresence>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
