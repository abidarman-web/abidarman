import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserAccount } from '../types';
import {
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Loader2,
  Code,
  Zap,
  HelpCircle,
  Terminal,
  Copy,
  Check
} from 'lucide-react';

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserAccount;
}

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  isOpen,
  onClose,
  currentUser,
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello ${currentUser.name}! I am your **Gemini AI Co-Pilot** for the Abidarman Web App Hub. 

I can assist you with:
- **Grade 10 STEM Projects** (Physics, Math, Chem, AI logic)
- **Deployment Guidance** (Cloud Run, Docker, Vercel, Netlify)
- **Father's Digoff Tools** (Invoicing, inventory, office utilities)
- **Code Optimization & Debugging**

What are you building today?`,
      timestamp: 'Just now',
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          userRole: currentUser.name,
        }),
      });

      const data = await res.json();
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.text || 'I analyzed your request. How else can I assist your deployment?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        sender: 'ai',
        text: `Sorry, I encountered an issue: ${err.message || 'Unable to connect to AI server'}. Please check your connection or key configuration.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-md">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-lg h-full glass-panel border-l border-white/20 p-6 flex flex-col justify-between shadow-2xl text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-purple-500/20 border border-purple-400/30 text-purple-300 shadow-md">
                <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
              </div>
              <div>
                <h3 className="font-bold text-base text-white">Gemini AI Co-Pilot</h3>
                <p className="text-[11px] text-slate-300">Grade 10 STEM & Digoff Deployment Assistant</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Prompts Bar */}
          <div className="py-3 flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-white/10 shrink-0 text-[11px]">
            <button
              onClick={() => handleSend("How to deploy a Grade 10 React app to Cloud Run?")}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 shrink-0 transition-all"
            >
              🚀 Cloud Run Deploy
            </button>
            <button
              onClick={() => handleSend("Suggest 3 Grade 10 STEM web app ideas for science fair.")}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 shrink-0 transition-all"
            >
              💡 G10 STEM Ideas
            </button>
            <button
              onClick={() => handleSend("How can my father's Digoff invoice app save PDFs automatically?")}
              className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 shrink-0 transition-all"
            >
              📄 Invoice PDF Code
            </button>
          </div>

          {/* Chat Stream Body */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1 text-xs">
            {messages.map((m) => {
              const isAi = m.sender === 'ai';
              return (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 ${isAi ? '' : 'flex-row-reverse'}`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-white font-bold text-[10px] ${
                      isAi
                        ? 'bg-purple-600/80 border border-purple-400'
                        : 'bg-indigo-600/80 border border-indigo-400'
                    }`}
                  >
                    {isAi ? <Bot className="w-4 h-4 text-purple-200" /> : <User className="w-4 h-4 text-indigo-200" />}
                  </div>

                  <div className="group relative max-w-[85%] space-y-1">
                    <div
                      className={`p-3.5 rounded-2xl border text-slate-200 leading-relaxed whitespace-pre-line ${
                        isAi
                          ? 'bg-slate-900/80 border-white/15 text-slate-200'
                          : 'bg-indigo-600/40 border-indigo-400/50 text-white'
                      }`}
                    >
                      {m.text}
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
                      <span>{m.timestamp}</span>
                      {isAi && (
                        <button
                          onClick={() => handleCopyText(m.id, m.text)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-white flex items-center gap-1"
                        >
                          {copiedId === m.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2.5 text-xs text-purple-300">
                <div className="w-7 h-7 rounded-full bg-purple-600/80 flex items-center justify-center">
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                </div>
                <div className="px-3 py-2 rounded-xl bg-slate-900/60 border border-white/10 animate-pulse">
                  Gemini is crafting response...
                </div>
              </div>
            )}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="pt-3 border-t border-white/10 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              placeholder="Ask Gemini AI about code, STEM, or digoff..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-3 text-xs rounded-xl glass-input border border-white/20 focus:border-purple-400 focus:ring-1 focus:ring-purple-400/40"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-3 rounded-xl glass-button text-white disabled:opacity-50 transition-all shadow-md shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
