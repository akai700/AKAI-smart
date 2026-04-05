"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Users, Activity, Database, AlertCircle, TrendingUp, 
  Settings, ArrowLeft, MoreVertical, CheckCircle, Clock
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const { dir } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: t('admin.metrics.activeConvos'), value: "142", icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: t('admin.metrics.resolutionRate'), value: "94%", icon: CheckCircle, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: t('admin.metrics.humanEscalations'), value: "12", icon: AlertCircle, color: "text-amber-500", bg: "bg-amber-500/10" },
    { label: t('admin.metrics.avgResponse'), value: "1.2s", icon: Clock, color: "text-purple-500", bg: "bg-purple-500/10" }
  ];

  const recentChats = [
    { id: "C-8472", user: "Ahmed A.", intent: "Pricing Inquiry", status: "Resolved", time: "2 min ago" },
    { id: "C-8471", user: "Sarah K.", intent: "Complaint", status: "Escalated", time: "15 min ago" },
    { id: "C-8470", user: "John D.", intent: "Technical Issue", status: "Active", time: "1 hr ago" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0A0D14] flex flex-col font-sans" dir={dir}>
      
      {/* Navbar */}
      <nav className="w-full bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition">
            <ArrowLeft size={20} className={dir === 'rtl' ? 'rotate-180' : ''} />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              AI
            </div>
            <h1 className="font-semibold text-lg dark:text-white uppercase tracking-tight">{t('admin.console')}</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => alert("Knowledge Base validation and re-indexing initiated...")}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm"
          >
            <Database size={16} />
            {t('admin.train')}
          </button>
        </div>
      </nav>

      <div className="flex flex-1">
        
        {/* Sidebar */}
        <aside className="w-64 bg-white/50 dark:bg-slate-950/50 border-r border-slate-200 dark:border-slate-800 hidden lg:block">
          <div className="flex flex-col gap-2 p-4">
            {[
              { id: 'overview', label: t('admin.overview'), icon: Activity },
              { id: 'chats', label: t('admin.liveChats'), icon: Users },
              { id: 'knowledge', label: t('admin.knowledgeBase'), icon: Database },
              { id: 'analytics', label: t('admin.analytics'), icon: TrendingUp },
              { id: 'settings', label: t('admin.settings'), icon: Settings },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  activeTab === item.id 
                    ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400" 
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold dark:text-white">{t('admin.dashboardTitle')}</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-1">{t('admin.dashboardSubtitle')}</p>
            </div>

            {activeTab === 'overview' && (
              <>
                {/* Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.label}</p>
                          <h3 className="text-2xl font-bold dark:text-white mt-1">{stat.value}</h3>
                        </div>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                          <stat.icon size={20} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Conversations */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                    <h3 className="font-semibold dark:text-white">{t('admin.recentEncounters')}</h3>
                    <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">{t('admin.viewAll')}</button>
                  </div>
                  
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {recentChats.map((chat) => (
                      <div key={chat.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-400 font-medium text-sm">
                            {chat.user.charAt(0)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-sm dark:text-white">{chat.user}</p>
                              <span className="text-xs text-slate-400">&bull; {chat.time}</span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{chat.intent}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                            chat.status === 'Resolved' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                            chat.status === 'Escalated' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                            'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                          }`}>
                            {chat.status}
                          </span>
                          <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                            <MoreVertical size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'chats' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center justify-center min-h-[400px]">
                <p className="text-slate-500 dark:text-slate-400 font-medium">{t('admin.liveChats')} - Coming Soon</p>
              </div>
            )}

            {activeTab === 'knowledge' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center justify-center min-h-[400px]">
                <p className="text-slate-500 dark:text-slate-400 font-medium">{t('admin.knowledgeBase')} - Coming Soon</p>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center justify-center min-h-[400px]">
                <p className="text-slate-500 dark:text-slate-400 font-medium">{t('admin.analytics')} - Coming Soon</p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex items-center justify-center min-h-[400px]">
                <p className="text-slate-500 dark:text-slate-400 font-medium">{t('admin.settings')} - Coming Soon</p>
              </div>
            )}

          </motion.div>
        </main>
      </div>

    </div>
  );
}
