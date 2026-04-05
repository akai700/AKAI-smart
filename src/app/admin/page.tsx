"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Activity, Database, AlertCircle, TrendingUp, 
  Settings, ArrowLeft, MoreVertical, CheckCircle, Clock, X, Save
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/context/LanguageContext';
import initialKbData from '@/data/knowledgeBase.json';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const { dir } = useLanguage();
  const [activeTab, setActiveTab] = useState('overview');
  
  const [isTraining, setIsTraining] = useState(false);
  const [trainingProgress, setTrainingProgress] = useState(0);

  // Knowledge Base State
  const [kbDocs, setKbDocs] = useState(initialKbData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEntry, setNewEntry] = useState({ topic: '', question: '', answer: '' });

  const handleTrainAction = () => {
    if(isTraining) return;
    setIsTraining(true);
    setTrainingProgress(0);
    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => { 
            setIsTraining(false); 
            setTrainingProgress(0); 
            alert(t('admin.trainComplete')); 
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 400);
  };

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.topic || !newEntry.question || !newEntry.answer) return;
    
    const entry = {
      id: Date.now(),
      ...newEntry
    };
    
    setKbDocs([entry, ...kbDocs]);
    setNewEntry({ topic: '', question: '', answer: '' });
    setIsModalOpen(false);
  };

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
            onClick={handleTrainAction}
            disabled={isTraining}
            className={`flex items-center gap-2 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm overflow-hidden relative ${isTraining ? 'bg-indigo-800 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
          >
            {isTraining && <div className="absolute left-0 top-0 bottom-0 bg-indigo-500 opacity-50" style={{ width: `${trainingProgress}%` }}></div>}
            <Database size={16} className={isTraining ? 'animate-pulse' : ''} />
            <span className="relative z-10">{isTraining ? `${t('admin.training')} ${Math.min(trainingProgress, 100)}%` : t('admin.train')}</span>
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
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex min-h-[500px]">
                {/* Chat List */}
                <div className="w-1/3 border-r border-slate-200 dark:border-slate-800 overflow-y-auto">
                   {recentChats.map(chat => (
                     <div key={chat.id} className="p-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer transition">
                        <h4 className="font-medium text-sm dark:text-white">{chat.user}</h4>
                        <p className="text-xs text-slate-500 mt-1">{chat.intent}</p>
                        <div className="mt-2 text-[10px] text-slate-400 flex justify-between">
                          <span>{chat.time}</span>
                          <span className={`font-medium ${chat.status === 'Active' ? 'text-blue-500' : chat.status === 'Escalated' ? 'text-amber-500' : 'text-emerald-500'}`}>{chat.status}</span>
                        </div>
                     </div>
                   ))}
                </div>
                {/* Chat Transcript View */}
                <div className="w-2/3 p-6 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col relative">
                   <div className="border-b border-slate-200 dark:border-slate-800 pb-4 mb-4">
                     <h3 className="font-semibold dark:text-white">{t('admin.chatTranscript')}: C-8470 (John D.)</h3>
                     <p className="text-xs text-blue-500 mt-1 font-medium flex items-center gap-1">
                       <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                       {t('admin.activeWithAi')}
                     </p>
                   </div>
                   <div className="flex-1 space-y-4">
                      {/* User message */}
                      <div className="flex justify-start">
                        <div className="bg-indigo-600 text-white p-3 rounded-2xl rounded-tl-sm text-sm max-w-[80%] shadow-sm">
                           Hello, I need help with my recent purchase login.
                        </div>
                      </div>
                      {/* AI message */}
                      <div className="flex justify-end">
                        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 p-3 rounded-2xl rounded-tr-sm text-sm max-w-[80%] shadow-sm">
                           Hello John! I&apos;d be happy to help. Can you provide the email address associated with your account?
                        </div>
                      </div>
                   </div>
                   
                   <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                     <div className="flex gap-2">
                       <input disabled className={`flex-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm opacity-60 text-slate-500 cursor-not-allowed ${dir === 'rtl' ? 'text-right' : 'text-left'}`} placeholder={t('admin.takeoverPlaceholder')} />
                       <button className="bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition shadow-sm">
                         {t('admin.takeover')}
                       </button>
                     </div>
                   </div>
                </div>
              </div>
            )}

            {activeTab === 'knowledge' && (
               <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden p-6 relative">
                 <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold dark:text-white">{t('admin.docEntries')}</h3>
                      <p className="text-sm text-slate-500 mt-1">{t('admin.docManage')}</p>
                    </div>
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition shadow-md active:scale-95"
                    >
                      {t('admin.addEntry')}
                    </button>
                 </div>
                 
                 <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    {kbDocs.map((doc: { id: number; topic: string; question: string; answer: string; }) => (
                      <div key={doc.id} className="p-4 bg-slate-50/50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 rounded-xl hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition">
                         <div className="flex gap-2 items-center mb-3">
                            <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider">{doc.topic}</span>
                            <h4 className="font-semibold text-sm dark:text-slate-100">{doc.question}</h4>
                         </div>
                         <p className={`text-sm text-slate-600 dark:text-slate-400 leading-relaxed ${dir === 'rtl' ? 'pr-2 border-r-2 ml-0 mr-1' : 'pl-2 border-l-2 ml-1'} border-slate-200 dark:border-slate-700`}>
                           &quot;{doc.answer}&quot;
                         </p>
                      </div>
                    ))}
                 </div>

                 {/* ADD ENTRY MODAL */}
                 <AnimatePresence>
                   {isModalOpen && (
                     <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.95, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: 20 }}
                          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl p-6"
                        >
                           <div className="flex justify-between items-center mb-6">
                              <h3 className="text-xl font-bold dark:text-white flex items-center gap-2">
                                <Database size={20} className="text-indigo-600" />
                                {t('admin.addEntry')}
                              </h3>
                              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                <X size={20} />
                              </button>
                           </div>

                           <form onSubmit={handleAddEntry} className="space-y-4">
                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">{t('admin.docEntries')} (Topic)</label>
                                <input 
                                  required
                                  value={newEntry.topic}
                                  onChange={(e) => setNewEntry({...newEntry, topic: e.target.value})}
                                  placeholder="e.g. shipping, pricing..."
                                  className={`w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-indigo-500/20 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Question</label>
                                <input 
                                  required
                                  value={newEntry.question}
                                  onChange={(e) => setNewEntry({...newEntry, question: e.target.value})}
                                  placeholder="What do users usually ask?"
                                  className={`w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-indigo-500/20 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 ml-1">Answer</label>
                                <textarea 
                                  required
                                  rows={4}
                                  value={newEntry.answer}
                                  onChange={(e) => setNewEntry({...newEntry, answer: e.target.value})}
                                  placeholder="Provide the AI with the source of truth answer..."
                                  className={`w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-indigo-500/20 resize-none ${dir === 'rtl' ? 'text-right' : 'text-left'}`}
                                />
                              </div>

                              <div className="pt-2 flex gap-3">
                                 <button 
                                   type="button" 
                                   onClick={() => setIsModalOpen(false)}
                                   className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold py-3 rounded-xl hover:bg-slate-200 transition active:scale-95 text-sm"
                                 >
                                   Cancel
                                 </button>
                                 <button 
                                   type="submit"
                                   className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 active:scale-95 text-sm"
                                 >
                                   <Save size={18} />
                                   Save Entry
                                 </button>
                              </div>
                           </form>
                        </motion.div>
                     </div>
                   )}
                 </AnimatePresence>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   {/* Chart 1: Volume */}
                   <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                     <h3 className="font-semibold text-sm text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-wider">{t('admin.chatVolume')}</h3>
                     <div className="flex items-end gap-3 h-48">
                       {[30, 45, 25, 60, 80, 50, 95].map((h, i) => (
                         <div key={i} className="flex-1 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-t-md relative group flex flex-col justify-end">
                            <div className="w-full bg-indigo-500 rounded-t-md transition-all duration-700 ease-out hover:bg-indigo-400" style={{ height: `${h}%` }}></div>
                         </div>
                       ))}
                     </div>
                     <div className="flex justify-between mt-4 text-xs font-medium text-slate-400">
                       <span>{t('admin.days.mon')}</span><span>{t('admin.days.tue')}</span><span>{t('admin.days.wed')}</span><span>{t('admin.days.thu')}</span><span>{t('admin.days.fri')}</span><span>{t('admin.days.sat')}</span><span>{t('admin.days.sun')}</span>
                     </div>
                   </div>
                   
                   {/* Chart 2: Status Breakdown */}
                   <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col">
                     <h3 className="font-semibold text-sm text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-wider">{t('admin.resolutionBreakdown')}</h3>
                     <div className="space-y-6 flex-1 justify-center flex flex-col">
                        <div>
                           <div className="flex justify-between text-sm mb-2"><span className="dark:text-white font-medium">{t('admin.resolvedAuto')}</span><span className="font-bold text-emerald-500">72%</span></div>
                           <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden"><div className="bg-emerald-500 h-full rounded-full" style={{ width: '72%' }}></div></div>
                        </div>
                        <div>
                           <div className="flex justify-between text-sm mb-2"><span className="dark:text-white font-medium">{t('admin.escalatedHuman')}</span><span className="font-bold text-amber-500">18%</span></div>
                           <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden"><div className="bg-amber-500 h-full rounded-full" style={{ width: '18%' }}></div></div>
                        </div>
                        <div>
                           <div className="flex justify-between text-sm mb-2"><span className="dark:text-white font-medium">{t('admin.droppedUnresolved')}</span><span className="font-bold text-red-500">10%</span></div>
                           <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5 overflow-hidden"><div className="bg-red-500 h-full rounded-full" style={{ width: '10%' }}></div></div>
                        </div>
                     </div>
                   </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 space-y-8 max-w-3xl">
                 <div>
                    <h3 className="font-bold text-lg dark:text-white mb-1">{t('admin.agentBehavior')}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 border-b border-slate-100 dark:border-slate-800 pb-4">{t('admin.agentConfig')}</p>
                    
                    <div className="space-y-6">
                       <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                          <div>
                             <h4 className="font-semibold text-sm dark:text-white">{t('admin.autoEscalation')}</h4>
                             <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-md">{t('admin.autoEscalationDesc')}</p>
                          </div>
                          <button className={`w-12 h-6 bg-indigo-500 rounded-full relative cursor-pointer shadow-inner`}><div className={`w-4 h-4 bg-white rounded-full absolute top-1 ${dir === 'rtl' ? 'left-1' : 'right-1'} shadow-sm`}></div></button>
                       </div>
                       
                       <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                          <div>
                             <h4 className="font-semibold text-sm dark:text-white">{t('admin.strictContext')}</h4>
                             <p className="text-xs text-slate-500 mt-1 leading-relaxed max-w-md">{t('admin.strictContextDesc')}</p>
                          </div>
                          <button className={`w-12 h-6 bg-indigo-500 rounded-full relative cursor-pointer shadow-inner`}><div className={`w-4 h-4 bg-white rounded-full absolute top-1 ${dir === 'rtl' ? 'left-1' : 'right-1'} shadow-sm`}></div></button>
                       </div>
                       
                       <div className="pt-4">
                          <label className="block text-sm font-semibold dark:text-white mb-2">{t('admin.greetingConfig')}</label>
                          <textarea 
                            className={`w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-4 text-sm dark:text-white focus:ring-2 focus:ring-indigo-500/50 outline-none transition ${dir === 'rtl' ? 'text-right' : 'text-left'}`} 
                            rows={3} 
                            defaultValue={t('admin.greetingDefault')} 
                          />
                       </div>
                    </div>
                 </div>
                 
                 <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition shadow-md hover:shadow-lg">
                      {t('admin.saveChanges')}
                    </button>
                 </div>
              </div>
            )}

          </motion.div>
        </main>
      </div>

    </div>
  );
}
