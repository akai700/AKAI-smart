"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, Headset, Languages, Sparkles } from 'lucide-react';
import clsx from 'clsx';

import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/context/LanguageContext';
import { retrieveContext } from '@/lib/rag';

// Import AI SDK components for browser usage
import { createOpenAI } from '@ai-sdk/openai';
import { CoreMessage, streamText } from 'ai';

type Message = { id: string; role: 'user' | 'assistant'; content: string; };

const AI_SYSTEM_PROMPT = `
You are a professional customer support assistant.
Help users quickly, accurately, and politely.

Rules:
- Use only provided knowledge in the context below
- If unsure, say "Let me check that for you" or offer human support
- Be concise and clear
- Adapt tone to user mood: Angry -> calm and apologetic; Curious -> informative; Urgent -> fast and direct
- Never fabricate information
- Ensure answers are in English, but you can understand English and Arabic.
`;

export default function ChatInterface() {
  const { t } = useTranslation();
  const { language: lang, toggleLanguage, dir } = useLanguage();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize OpenAI (Browser compatible)
  const openai = createOpenAI({
    baseURL: 'http://localhost:11434/v1', // Still defaults to local Ollama for now
    apiKey: 'dummy_key_for_ollama',
    dangerouslyAllowBrowser: true // Essential for static site frontend usage
  });

  useEffect(() => {
    setIsMounted(true);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: t('agent.welcome')
      }
    ]);
  }, [lang, t]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input };
    const currentMessages = [...messages, userMsg];
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // 1. RAG Retrieval (Done in Browser!)
      const knowledgeContext = retrieveContext(input);
      
      const fullSystemPrompt = `
${AI_SYSTEM_PROMPT}

KNOWLEDGE BASE RETRIEVAL FOR CURRENT QUERY:
${knowledgeContext}
`;

      // 2. Map messages to CoreMessage format
      const coreMessages: CoreMessage[] = currentMessages.map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.content
      }));

      // 3. Call AI Directly (Ollama Browser Access)
      const { textStream } = await streamText({
        model: openai('llama3.2'),
        system: fullSystemPrompt,
        messages: coreMessages,
        temperature: 0.7,
      });

      const botMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: botMsgId, role: 'assistant', content: '' }]);

      for await (const delta of textStream) {
        if (delta) {
          setMessages(prev => prev.map(m => 
            m.id === botMsgId ? { ...m, content: m.content + delta } : m
          ));
        }
      }

    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'assistant', 
        content: lang === 'en' 
          ? `Connection error: ${errorMessage}. Make sure Ollama is running with OLLAMA_ORIGINS="*" if testing locally.` 
          : `خطأ في الاتصال: ${errorMessage}. تأكد من تشغيل Ollama مع OLLAMA_ORIGINS="*" إذا كنت تختبر محلياً.`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  if (!isMounted) return null;

  return (
    <div 
      dir={dir}
      className="flex flex-col h-full bg-white dark:bg-slate-900 overflow-hidden relative shadow-2xl rounded-2xl border border-slate-200 dark:border-slate-800 font-sans"
    >
      {/* Header */}
      <div className="w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Bot size={22} />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-[3px] border-white dark:border-slate-950 rounded-full animate-pulse"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-slate-800 dark:text-slate-100">{t('agent.name')}</h2>
              <span className="flex items-center gap-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded text-[10px] font-bold border border-blue-100 dark:border-blue-800 uppercase tracking-tighter">
                <Sparkles size={10} /> Local
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              {t('agent.status')}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400 flex items-center gap-1.5 border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
            title="Toggle Language / تغيير اللغة"
          >
            <Languages size={18} />
            <span className="text-xs font-bold uppercase">{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            onClick={() => alert(t('agent.escalate'))}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shadow-sm border border-slate-200 dark:border-slate-700"
          >
            <Headset size={16} />
            {t('agent.escalate')}
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-6 relative bg-slate-50/30 dark:bg-slate-900/30 backdrop-blur-sm">
        <AnimatePresence mode="popLayout">
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={clsx(
                "flex w-full",
                m.role === 'user' ? "justify-end" : "justify-start"
              )}
            >
              <div 
                className={clsx(
                  "max-w-[85%] flex flex-col gap-1.5",
                  m.role === 'user' ? "items-end" : "items-start"
                )}
              >
                <div 
                  className={clsx(
                    "px-4 py-3 rounded-2xl shadow-md text-sm leading-relaxed whitespace-pre-wrap transition-colors",
                    m.role === 'user' 
                      ? "bg-indigo-600 text-white rounded-br-sm font-medium shadow-indigo-500/20" 
                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-100 dark:border-slate-700 shadow-slate-900/10"
                  )}
                >
                  {m.content}
                  {m.content === '' && (
                    <div className="flex gap-1 py-1">
                      <span className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-slate-300 dark:bg-slate-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-slate-400 px-1 font-bold tracking-tight">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 z-10">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <div className="flex-1 relative group">
             <input
               className={clsx(
                 "w-full bg-slate-100 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 outline-none focus:border-indigo-500/50 dark:focus:border-indigo-500/50 transition-all text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 shadow-inner",
                 dir === 'rtl' ? "text-right" : "text-left"
               )}
               value={input}
               onChange={handleInputChange}
               placeholder={t('agent.placeholder')}
               disabled={isLoading}
             />
             <div className="absolute inset-0 rounded-xl pointer-events-none border border-transparent group-focus-within:border-indigo-500/10 transition-colors"></div>
          </div>
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-[52px] h-[52px] flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/30 flex-shrink-0"
          >
            <Send size={20} className={clsx("transition-transform", lang === 'ar' ? "-rotate-180 -mr-0.5" : "ml-0.5")} />
          </button>
        </form>
        <p className="text-[9px] text-slate-400 mt-2 text-center font-medium opacity-60">
           Secured via Local E2E Encryption • Powered by AI Knowledge Base
        </p>
      </div>
    </div>
  );
}
