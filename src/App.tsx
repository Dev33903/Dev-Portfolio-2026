import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MacOsMenuBar } from './components/MacOsMenuBar';
import { MacOsWorkspace } from './components/MacOsWorkspace';
import { ProjectsGrid } from './components/ProjectsGrid';
import { DesignApproach } from './components/DesignApproach';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingChat } from './components/FloatingChat';

export default function App() {
  // Navigation active state
  const [activeTab, setActiveTab] = useState<'ai' | 'projects' | 'skills' | 'timeline' | 'bio'>('ai');
  
  // Interactive mouse tracker for cinematic background parallax orbs
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // AI Recruiter Companion State
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'ai', text: string }>>([
    { 
      sender: 'ai', 
      text: "Hello! I am Aura, Dev Pathak's digital chief of staff. I am connected directly to his core CV data. Ask me anything, or click a suggestion below to start evaluating him!" 
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [thoughtLogs, setThoughtLogs] = useState<string[]>([]);

  // Floating Chatbot State
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState<boolean>(false);
  const [floatingInput, setFloatingInput] = useState<string>('');
  const [hasNewFloatingMessage, setHasNewFloatingMessage] = useState<boolean>(false);

  // Client-side API key configuration for pure static hosting fallback (e.g. Netlify)
  const [localApiKey, setLocalApiKey] = useState<string>(() => {
    return localStorage.getItem('DEV_PORTFOLIO_GEMINI_KEY') || '';
  });
  const [showKeyInput, setShowKeyInput] = useState<boolean>(false);

  const saveLocalApiKey = (key: string) => {
    setLocalApiKey(key);
    if (key.trim()) {
      localStorage.setItem('DEV_PORTFOLIO_GEMINI_KEY', key.trim());
    } else {
      localStorage.removeItem('DEV_PORTFOLIO_GEMINI_KEY');
    }
  };

  // Trigger floating notification badge
  useEffect(() => {
    if (chatHistory.length > 0) {
      const lastMsg = chatHistory[chatHistory.length - 1];
      if (lastMsg.sender === 'ai' && !isFloatingChatOpen) {
        setHasNewFloatingMessage(true);
      }
    }
  }, [chatHistory, isFloatingChatOpen]);

  // Dynamic Clock
  const [currentTime, setCurrentTime] = useState<string>('Wed May 6 1:09 PM');
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit', 
        hour12: true 
      };
      setCurrentTime(new Date().toLocaleDateString('en-US', options));
    };
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);

  // System prompt for Aura AI
  const SYSTEM_PROMPT = `You are Aura, the AI representative for Dev Pathak — a Full Stack Developer, Graphic Designer, and AI-Powered Builder from Ahmedabad, Gujarat, India.

PROFILE: devpathak2109@gmail.com | +91 72029-65825 | linkedin.com/in/dev-pathak-346b0b28a | github.com/Dev33903 | BCA Final Year (2025) | Immediate Joiner

SKILLS: Adobe Photoshop, Illustrator, CorelDRAW, Figma, Canva | HTML5, CSS3, Bootstrap 5, React, Tailwind CSS | PHP, MySQL, Laravel, Node.js, Express, REST APIs | Java, Python, JavaScript | Claude AI API, ChatGPT, Cursor AI, GitHub Copilot | Git, VS Code, Netlify, WordPress

EXPERIENCE: Graphic Design Intern at Aekam INC (4 months) | Web Dev Intern at Sparks to Ideas (15 days) | Freelance Developer & Designer at Dev Pixel (2022–present)

PROJECTS: EcoHubb (B2B Eco E-Commerce, PHP/MySQL/Laravel) | Pixel AI (Claude API chatbot) | Pulse Clinic (Healthcare website) | Dev Pixel (Portfolio)

RULES: Respond ONLY in English. Use markdown: ### headings, - bullets, **bold**. Be professional, enthusiastic, and persuasive about Dev's skills.`;

  // Call server-side API which uses NVIDIA API with GLM 5.2
  const callAiApi = async (contents: any[]): Promise<string> => {
    // Detect environment: Netlify uses /api/chat, local dev uses /api/gemini
    const isNetlify = window.location.hostname.includes('netlify') || 
                      window.location.hostname.includes('.app') ||
                      (typeof process !== 'undefined' && process.env?.NETLIFY === 'true');
    const endpoint = isNetlify ? '/api/chat' : '/api/gemini';

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents })
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData?.error?.message || `API error: ${res.status}`);
    }

    const data = await res.json();
    return data.text || '';
  };

  // AI Response Function
  const handleSendAiMessage = async (customPrompt?: string, isFloating?: boolean) => {
    const promptToSend = customPrompt || (isFloating ? floatingInput : inputMessage);
    if (!promptToSend.trim() || isAiLoading) return;

    // Add user message to chat
    setChatHistory(prev => [...prev, { sender: 'user', text: promptToSend }]);
    if (isFloating) {
      setFloatingInput('');
    } else {
      setInputMessage('');
    }
    setIsAiLoading(true);
    setThoughtLogs([]);

    // Dynamic Thinking logs
    const steps = [
      "🔍 [Cognition Stage] Analyzing recruiter query semantic intent...",
      "⚡ [Thinking] Querying Dev Pathak's portfolio context database...",
      "🧠 [High Thinking Engine] Assessing fit for specified requirements & deliverables...",
      "✍️ [Synthesis] Formulating immaculate corporate pitch..."
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setThoughtLogs(prev => [...prev, steps[currentStep]]);
        currentStep++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    // Build alternating chat history starting with user's first input
    const contents = [];
    const firstUserIdx = chatHistory.findIndex(msg => msg.sender === 'user');
    if (firstUserIdx !== -1) {
      for (let i = firstUserIdx; i < chatHistory.length; i++) {
        const msg = chatHistory[i];
        contents.push({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: promptToSend }]
    });

    try {
      let aiText = '';
      let isLocalFallbackUsed = false;

      try {
        aiText = await callAiApi(contents);
      } catch (err) {
        console.error("Netlify function call failed", err);
        isLocalFallbackUsed = true;
      }

      clearInterval(interval);

      if (isLocalFallbackUsed) {
        // Generates beautiful offline mock answers matching candidate details
        setTimeout(() => {
          let offlineAnswer = "";
          if (promptToSend.toLowerCase().includes('hire') || promptToSend.toLowerCase().includes('why')) {
            offlineAnswer = "### Why Hire Dev Pathak?\n\nDev Pathak bridges the gap between digital arts and computer science. Key highlights include:\n\n- **Multidisciplinary Skillset**: Master of Adobe Creative Suite (Photoshop, Illustrator), high-fidelity Figma designs, full-stack PHP/Laravel, and modern React/Tailwind frontends.\n- **Proven Internships**: 4 months of Graphic Design intern experience at **Aekam INC** and micro-placement Web Development at **Sparks to Ideas**.\n- **Immediate Availability**: Located in Ahmedabad, Gujarat, India, and ready to join immediately.";
          } else if (promptToSend.toLowerCase().includes('ecohubb')) {
            offlineAnswer = "### EcoHubb – Smart B2B Eco-Friendly E-Commerce Hub\n\nEcoHubb is Dev's flagship B2B platform:\n\n- **Role-Based Panels**: Portals for manufacturers, admins, and corporate clients.\n- **Core Stack**: Developed with **PHP**, **MySQL**, **Laravel (Basic)**, **REST APIs**, and **Bootstrap 5**.";
          } else {
            offlineAnswer = "### Aura Intelligence Assistant\n\nDev Pathak is a Full Stack Developer and Graphic Designer. Ready to join immediately.\n\n*How can I help you learn more about his background, projects, or hireable skills today?*";
          }

          setChatHistory(prev => [...prev, { sender: 'ai', text: offlineAnswer }]);
          setIsAiLoading(false);
        }, 1200);
        return;
      }

      if (aiText) {
        setChatHistory(prev => [...prev, { sender: 'ai', text: aiText }]);
      }
    } catch (err) {
      console.error(err);
      clearInterval(interval);
      setTimeout(() => {
        setChatHistory(prev => [...prev, { 
          sender: 'ai', 
          text: "Dev Pathak is a high-grade full stack developer and graphic designer with solid skills in Laravel, MySQL, React, and Adobe Photoshop. He is fully qualified for immediate roles." 
        }]);
        setIsAiLoading(false);
      }, 1000);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0c0c] text-white selection:bg-brand/30">
      
      {/* Global Background Video with Poster Fallback */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920"
          className="w-full h-full object-cover pointer-events-none opacity-25"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4" 
        />
        {/* Dark Radial Overlay */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0c0c0c]/85 to-[#0c0c0c] pointer-events-none" />
      </div>

      {/* Parallax Glowing Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{
            x: mousePos.x * 1.5,
            y: mousePos.y * 1.5,
          }}
          transition={{ type: "spring", damping: 45, stiffness: 70 }}
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-brand/10 blur-[130px] opacity-70"
        />
        <motion.div 
          animate={{
            x: mousePos.x * -1.2,
            y: mousePos.y * -1.2,
          }}
          transition={{ type: "spring", damping: 50, stiffness: 65 }}
          className="absolute bottom-[5%] -right-[10%] w-[55vw] h-[55vw] rounded-full bg-purple-500/5 blur-[160px] opacity-60"
        />
      </div>

      {/* Global Vertical Guide Lines */}
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 -translate-x-[calc(50%+36rem)] w-px bg-white/5 z-[5]" />
      <div className="hidden md:block pointer-events-none fixed inset-y-0 left-1/2 translate-x-[calc(-50%+36rem)] w-px bg-white/5 z-[5]" />

      {/* SVG noise filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" />
          <feComposite in2="SourceGraphic" operator="in" result="noise" />
          <feBlend in="SourceGraphic" in2="noise" mode="multiply" />
        </filter>
      </svg>

      <Navbar />

      <Hero />

      <MacOsMenuBar 
        setActiveTab={setActiveTab} 
        currentTime={currentTime} 
      />

      <MacOsWorkspace
        activeTab={activeTab}
        setActiveTab={setActiveTab}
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

      <ProjectsGrid />

      <DesignApproach />

      <ContactSection />

      <Footer />

      <FloatingChat
        chatHistory={chatHistory}
        floatingInput={floatingInput}
        setFloatingInput={setFloatingInput}
        isFloatingChatOpen={isFloatingChatOpen}
        setIsFloatingChatOpen={setIsFloatingChatOpen}
        hasNewFloatingMessage={hasNewFloatingMessage}
        setHasNewFloatingMessage={setHasNewFloatingMessage}
        isAiLoading={isAiLoading}
        thoughtLogs={thoughtLogs}
        localApiKey={localApiKey}
        saveLocalApiKey={saveLocalApiKey}
        showKeyInput={showKeyInput}
        setShowKeyInput={setShowKeyInput}
        handleSendAiMessage={handleSendAiMessage}
      />

    </div>
  );
}
