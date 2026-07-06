import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Bot, Settings, Minus, X, MessageSquare, Send, Sparkles } from 'lucide-react';

interface FloatingChatProps {
  chatHistory: Array<{ sender: 'user' | 'ai', text: string }>;
  floatingInput: string;
  setFloatingInput: (input: string) => void;
  isFloatingChatOpen: boolean;
  setIsFloatingChatOpen: (open: boolean) => void;
  hasNewFloatingMessage: boolean;
  setHasNewFloatingMessage: (hasNew: boolean) => void;
  isAiLoading: boolean;
  thoughtLogs: string[];
  localApiKey: string;
  saveLocalApiKey: (key: string) => void;
  showKeyInput: boolean;
  setShowKeyInput: (show: boolean) => void;
  handleSendAiMessage: (customPrompt?: string, isFloating?: boolean) => void;
}

export function FloatingChat({
  chatHistory,
  floatingInput,
  setFloatingInput,
  isFloatingChatOpen,
  setIsFloatingChatOpen,
  hasNewFloatingMessage,
  setHasNewFloatingMessage,
  isAiLoading,
  thoughtLogs,
  localApiKey,
  saveLocalApiKey,
  showKeyInput,
  setShowKeyInput,
  handleSendAiMessage
}: FloatingChatProps) {
  const floatingChatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFloatingChatOpen) {
      floatingChatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isFloatingChatOpen, isAiLoading, thoughtLogs]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">
      
      {/* Floating Chat Window */}
      <AnimatePresence>
        {isFloatingChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="w-[360px] max-w-[calc(100vw-2rem)] h-[480px] max-h-[80vh] rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
            style={{
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(0, 210, 255, 0.1)"
            }}
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0e0e0e]/50">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Bot className="w-5 h-5 text-brand" />
                  <span className="absolute bottom-0 right-0 w-1.5 h-1.5 rounded-full bg-emerald-500 ring-1 ring-black" />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-white uppercase tracking-wider font-mono">
                    Aura Copilot
                  </h3>
                  <p className="text-[9px] text-[#A4F4FD]/70 font-mono">
                    Active · {localApiKey ? 'Client Mode' : 'Server Mode'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setShowKeyInput(!showKeyInput)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    localApiKey ? 'text-emerald-400 hover:bg-emerald-500/10' : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                  title="Client API Key Settings"
                >
                  <Settings className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    setIsFloatingChatOpen(false);
                    setHasNewFloatingMessage(false);
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {showKeyInput && (
              <div className="p-3 bg-white/[0.02] border-b border-white/5 text-[10px] text-white/70 space-y-2">
                <p className="leading-relaxed">
                  🚀 <strong>Static Deploy Key:</strong> If hosting on Netlify, enter your API Key here.
                </p>
                <div className="flex items-center gap-1.5">
                  <input
                    type="password"
                    value={localApiKey}
                    onChange={(e) => saveLocalApiKey(e.target.value)}
                    placeholder="Enter API Key..."
                    className="flex-1 bg-black/50 border border-white/10 rounded px-2 py-1 text-[10px] text-white placeholder-white/20 focus:outline-none focus:border-brand/50"
                  />
                  {localApiKey && (
                    <button
                      onClick={() => saveLocalApiKey('')}
                      className="px-1.5 py-1 bg-red-500/15 text-red-400 rounded hover:bg-red-500/25 transition-colors cursor-pointer text-[9px]"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Message Feed */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col bg-black/20">
              {chatHistory.map((msg, i) => (
                <div 
                  key={i} 
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] rounded-xl p-3 text-[11px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-brand/20 text-white border border-brand/20/40 ml-4'
                        : 'bg-white/[0.03] text-white/90 border border-white/5 mr-4'
                    }`}
                  >
                    <div className="font-semibold mb-0.5 text-[9px] text-white/40 font-mono">
                      {msg.sender === 'user' ? 'YOU' : 'AURA'}
                    </div>
                    {msg.sender === 'user' ? (
                      <p className="font-medium whitespace-pre-wrap">{msg.text}</p>
                    ) : (
                      <div className="text-white/95 leading-relaxed font-medium markdown-body">
                        <ReactMarkdown
                          components={{
                            h3: ({ node, ...props }) => <h3 className="text-[10px] font-bold text-[#A4F4FD] mt-2 mb-1 uppercase tracking-wider font-mono border-b border-white/5 pb-0.5" {...props} />,
                            p: ({ node, ...props }) => <p className="mb-1.5 leading-relaxed" {...props} />,
                            ul: ({ node, ...props }) => <ul className="list-disc pl-3.5 space-y-0.5 mb-1.5 text-white/80" {...props} />,
                            ol: ({ node, ...props }) => <ol className="list-decimal pl-3.5 space-y-0.5 mb-1.5 text-white/80" {...props} />,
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

              {/* Loading Thought States */}
              {isAiLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/[0.01] border border-white/5 rounded-xl p-3 mr-4 w-full space-y-2">
                    <div className="flex items-center gap-2 text-brand">
                      <Sparkles className="w-3 h-3 animate-spin" />
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#A4F4FD]">
                        AURA is thinking...
                      </span>
                    </div>
                    <div className="space-y-1 pl-3 border-l border-white/5 text-[9px] font-mono text-white/40">
                      {thoughtLogs.slice(-2).map((log, lIdx) => (
                        <div key={lIdx}>{log}</div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div ref={floatingChatEndRef} />
            </div>

            {/* Suggestion Prompts */}
            <div className="px-3 py-2 border-t border-white/5 bg-[#0e0e0e]/60">
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none snap-x">
                {[
                  "Why hire Dev?",
                  "What is EcoHubb?",
                  "His tech skills?",
                  "Availability?"
                ].map((sug) => (
                  <button
                    key={sug}
                    onClick={() => handleSendAiMessage(sug, true)}
                    disabled={isAiLoading}
                    className="text-[10px] whitespace-nowrap bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/5 rounded-full px-2.5 py-1 transition-colors cursor-pointer disabled:opacity-50 snap-start"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendAiMessage(undefined, true);
              }}
              className="p-2.5 border-t border-white/5 bg-black/80 flex items-center gap-2"
            >
              <input
                type="text"
                value={floatingInput}
                onChange={(e) => setFloatingInput(e.target.value)}
                placeholder="Ask Aura anything about Dev..."
                className="flex-1 bg-white/[0.03] border border-white/5 rounded-lg px-3 py-2 text-[11px] text-white placeholder-white/25 focus:outline-none focus:border-white/10 transition-all font-medium"
              />
              <button
                type="submit"
                disabled={isAiLoading || !floatingInput.trim()}
                className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center cursor-pointer hover:bg-white/90 active:scale-95 transition-all disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Bubble Icon */}
      <motion.button
        onClick={() => {
          setIsFloatingChatOpen(!isFloatingChatOpen);
          setHasNewFloatingMessage(false);
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl relative cursor-pointer focus:outline-none transition-shadow duration-300"
        style={{
          boxShadow: "0 10px 30px rgba(255, 255, 255, 0.1), 0 0 20px rgba(0, 210, 255, 0.25)"
        }}
      >
        {isFloatingChatOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-6 h-6" />
            {hasNewFloatingMessage && (
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-brand rounded-full border-2 border-white animate-pulse" />
            )}
          </div>
        )}
      </motion.button>

    </div>
  );
}
