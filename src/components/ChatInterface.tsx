"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, Headset, Languages } from 'lucide-react';
import clsx from 'clsx';

import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/context/LanguageContext';

type Message = { id: string; role: 'user' | 'assistant'; content: string; };

export default function ChatInterface() {
  const { t } = useTranslation();
  const { language: lang, toggleLanguage, dir } = useLanguage();
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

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
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] })
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      
      const botMsgId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: botMsgId, role: 'assistant', content: '' }]);

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value, { stream: true });
          
          // Better logic to extract text if it's in the Vercel AI stream format
          // Format usually: 0:"token" or multiple lines of it
          let displayChunk = "";
          if (chunk.includes('0:')) {
             const lines = chunk.split('\n');
             for (const line of lines) {
                if (line.startsWith('0:')) {
                   try {
                     // Try parsing as JSON first
                     const content = JSON.parse(line.substring(2));
                     displayChunk += content;
                   } catch {
                     // Fallback: strip quotes and handle newlines manually
                     displayChunk += line.substring(2)
                       .replace(/^"/, '')
                       .replace(/"$/, '')
                       .replace(/\\n/g, '\n')
                       .replace(/\\"/g, '"');
                   }
                }
             }
          } else {
            // Fallback for raw text streams
            displayChunk = chunk;
          }

          if (displayChunk) {
            setMessages(prev => prev.map(m => 
              m.id === botMsgId ? { ...m, content: m.content + displayChunk } : m
            ));
          }
        }
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      setMessages(prev => [...prev, { 
        id: Date.now().toString(), 
        role: 'assistant', 
        content: lang === 'en' ? `Connection error: ${errorMessage}` : `خطأ في الاتصال: ${errorMessage}`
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
      <div className="w-full bg-white/80 dark:bg-slate-950/80 backdrop-blur-md p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white shadow-lg">
              <Bot size={20} />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-950 rounded-full"></div>
          </div>
          <div>
            <h2 className="font-bold text-slate-800 dark:text-slate-100">{t('agent.name')}</h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{t('agent.status')}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-500 dark:text-slate-400 flex items-center gap-1.5"
            title="Toggle Language / تغيير اللغة"
          >
            <Languages size={18} />
            <span className="text-xs font-bold uppercase">{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            onClick={() => alert(t('agent.escalate'))}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
          >
            <Headset size={16} />
            {t('agent.escalate')}
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-6 relative bg-slate-50/50 dark:bg-slate-900/50">
        {/* ... (rest of the messages area code remains same) ... */}
        <AnimatePresence>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className={clsx(
                "flex w-full",
                m.role === 'user' ? "justify-end" : "justify-start"
              )}
            >
              <div 
                className={clsx(
                  "max-w-[85%] flex flex-col gap-1",
                  m.role === 'user' ? "items-end" : "items-start"
                )}
              >
                <div 
                  className={clsx(
                    "px-4 py-3 rounded-2xl shadow-sm text-sm string-break leading-relaxed whitespace-pre-wrap",
                    m.role === 'user' 
                      ? "bg-blue-600 text-white rounded-br-sm font-medium" 
                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm border border-slate-100 dark:border-slate-700 shadow-md"
                  )}
                >
                  {m.content}
                </div>
                <span className="text-[9px] text-slate-400 px-1 font-bold">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-start w-full"
            >
              <div className="px-4 py-3 bg-white dark:bg-slate-800 rounded-2xl rounded-bl-sm border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-1.5 h-[42px]">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 z-10 shadow-inner">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            className="flex-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500/50 transition text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 text-right rtl:text-right ltr:text-left"
            value={input}
            onChange={handleInputChange}
            placeholder={t('agent.placeholder')}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-12 h-12 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-full transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex-shrink-0"
          >
            <Send size={18} className={clsx(lang === 'ar' ? "rotate-180 mr-1" : "ml-1")} />
          </button>
        </form>
      </div>
    </div>
  );
}
