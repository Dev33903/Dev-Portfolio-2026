import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, RefreshCw, Send, ArrowUpRight, Check, X } from 'lucide-react';
import { SectionEyebrow } from './SharedPrimitives';

export function ContactSection() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [isSendingMsg, setIsSendingMsg] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleSendMessageToDev = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) return;

    setIsSendingMsg(true);
    setSendError(null);
    setSentSuccess(false);

    try {
      // Always use Web3Forms for static deployment
      let dispatched = false;
      if (!dispatched) {
        console.log('Initiating direct browser-to-inbox transmission via Web3Forms...');
        const web3Response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: '6cc4a0e0-f255-48a2-9638-28c1da10ab86',
            name: senderName,
            email: senderEmail,
            message: senderMessage,
            subject: `💼 Portfolio Message from ${senderName}`,
            from_name: 'Dev Pathak Portfolio',
          })
        });

        const web3Data = await web3Response.json();
        if (!web3Response.ok || !web3Data.success) {
          throw new Error(web3Data.message || 'The email transmission gateway declined the message.');
        }
        console.log('Message successfully delivered directly via Web3Forms Client API!');
      }

      setSentSuccess(true);
      setSenderMessage('');
      setTimeout(() => setSentSuccess(false), 8000);
    } catch (err: any) {
      console.error('Contact Form Transmission Error:', err);
      setSendError(err.message || 'An unexpected error occurred during dispatch. Please try again.');
    } finally {
      setIsSendingMsg(false);
    }
  };

  return (
    <section className="relative z-10 max-w-4xl mx-auto px-6 py-20 md:py-28" id="contact-form-section">
      <div className="liquid-glass border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl relative overflow-hidden">
        {/* Glowing top line */}
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#00d2ff]/50 to-transparent" />
        
        <div className="text-center mb-10">
          <SectionEyebrow label="Connect Securely" tag="Inboxes" />
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-4">
            Secure Dev Pathak's Pipeline
          </h2>
          <p className="text-xs md:text-sm text-white/50 mt-2 max-w-md mx-auto leading-relaxed">
            Dispatch a direct transmission to Dev's secure inbox or schedule an evaluation interview.
          </p>
        </div>

        <form onSubmit={handleSendMessageToDev} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 font-mono pl-1">Your Name</label>
              <input 
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Enter full name"
                className="w-full bg-white/[0.02] border border-white/5 rounded-lg px-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00d2ff]/30 transition-all font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 font-mono pl-1">Your Email</label>
              <input 
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="Enter contact email address"
                className="w-full bg-white/[0.02] border border-white/5 rounded-lg px-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00d2ff]/30 transition-all font-medium"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-wider text-white/50 font-mono pl-1">Your Message</label>
            <textarea 
              rows={5}
              required
              value={senderMessage}
              onChange={(e) => setSenderMessage(e.target.value)}
              placeholder="Describe your design, web development project, or position details..."
              className="w-full bg-white/[0.02] border border-white/5 rounded-lg px-4 py-3.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#00d2ff]/30 transition-all font-medium"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-[11px] text-white/40 font-mono">
              <Lock className="w-3.5 h-3.5 text-brand" />
              <span>Protected by end-to-end sandbox encryption</span>
            </div>

            <button 
              type="submit"
              disabled={isSendingMsg}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-semibold text-xs px-6 py-3.5 hover:bg-white/95 active:scale-98 transition-all cursor-pointer disabled:opacity-50 shadow-md"
            >
              {isSendingMsg ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Transmitting message...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Transmission</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
                </>
              )}
            </button>
          </div>
        </form>

        <AnimatePresence>
          {sentSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl flex items-center gap-3 text-xs"
            >
              <div className="w-6 h-6 rounded-full bg-emerald-500/25 flex items-center justify-center text-emerald-300">
                <Check className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="font-bold">Transmission Succeeded</h4>
                <p className="text-emerald-400/70 mt-0.5">Your message has been dispatched securely to Dev Pathak's workspace. Thank you!</p>
              </div>
            </motion.div>
          )}

          {sendError && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-xl flex items-center gap-3 text-xs"
            >
              <div className="w-6 h-6 rounded-full bg-rose-500/25 flex items-center justify-center text-rose-300">
                <X className="w-3.5 h-3.5" />
              </div>
              <div>
                <h4 className="font-bold">Transmission Blocked</h4>
                <p className="text-rose-400/70 mt-0.5">{sendError}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
