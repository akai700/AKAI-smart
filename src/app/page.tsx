"use client";

import React from 'react';
import ChatInterface from '@/components/ChatInterface';
import Link from 'next/link';
import { Settings, MessageSquare, Plus, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/context/LanguageContext';

export default function Home() {
  const { t } = useTranslation();
  const { toggleLanguage, dir } = useLanguage();

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900" dir={dir}>
      
      {/* Sidebar - Optional desktop navigation */}
      <div className="hidden md:flex flex-col w-[260px] bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 p-4">
        <div className="flex items-center gap-2 mb-8 px-2 mt-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            A
          </div>
          <span className="font-semibold text-lg dark:text-white uppercase tracking-tight">AI Support Agent</span>
        </div>
        
        <button className="flex items-center justify-start gap-3 w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-4 py-3 transition text-sm font-medium mb-6">
          <Plus size={18} />
          {t('sidebar.newChat')}
        </button>
        
        <div className="flex flex-col gap-1 flex-1 overflow-hidden">
          <p className="text-xs text-slate-400 font-semibold px-2 mb-2 uppercase tracking-wider">{t('sidebar.recent')}</p>
          {[1, 2, 3].map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-slate-700 dark:text-slate-300 transition text-sm">
              <MessageSquare size={16} className="text-slate-400 flex-shrink-0" />
              <span className="truncate">{t('sidebar.supportTicket', { id: 1024 + i })}</span>
            </div>
          ))}
        </div>
        
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 mt-auto space-y-1">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-slate-700 dark:text-slate-300 transition text-sm"
          >
            <Languages size={18} className="text-slate-400" />
            <span>{t('Language')} (English/العربية)</span>
          </button>
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-slate-700 dark:text-slate-300 transition text-sm">
            <Settings size={18} className="text-slate-400" />
            <span>{t('sidebar.adminLink')}</span>
          </Link>
        </div>
      </div>

      {/* Main Chat Interface Container */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 bg-slate-50 dark:bg-[#0A0D14]">
        <div className="w-full max-w-3xl h-full pb-4 md:pb-0 md:h-[90vh]">
          <ChatInterface />
        </div>
      </main>

    </div>
  );
}
