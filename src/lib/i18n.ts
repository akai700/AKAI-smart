import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      sidebar: {
        newChat: 'New Chat',
        recent: 'Recent',
        adminLink: 'Admin Dashboard',
        supportTicket: 'Support ticket #{{id}}'
      },
      agent: {
        name: 'AI Support Agent',
        status: 'Online • Replies instantly',
        escalate: 'Escalate',
        placeholder: 'Type your message...',
        welcome: "Hello! I'm your AI Support Agent. How can I help you today?"
      },
      admin: {
        console: 'Support Console',
        train: 'Train Knowledge Base',
        overview: 'Overview',
        liveChats: 'Live Chats',
        knowledgeBase: 'Knowledge Base',
        analytics: 'Analytics',
        settings: 'Settings',
        dashboardTitle: 'Admin Dashboard',
        dashboardSubtitle: 'Monitor AI performance and handle human escalations.',
        metrics: {
          activeConvos: 'Active Convos',
          resolutionRate: 'Resolution Rate',
          humanEscalations: 'Human Escalations',
          avgResponse: 'Avg Response Time'
        },
        recentEncounters: 'Recent Encounters',
        viewAll: 'View All'
      }
    }
  },
  ar: {
    translation: {
      sidebar: {
        newChat: 'محادثة جديدة',
        recent: 'الأخيرة',
        adminLink: 'لوحة التحكم',
        supportTicket: 'تذكرة دعم #{{id}}'
      },
      agent: {
        name: 'مساعد الدعم الذكي',
        status: 'متصل • يرد فوراً',
        escalate: 'تصعيد',
        placeholder: 'اكتب رسالتك هنا...',
        welcome: "أهلاً بك! أنا مساعد الدعم الذكي الخاص بك. كيف يمكنني مساعدتك اليوم؟"
      },
      admin: {
        console: 'وحدة التحكم',
        train: 'تدريب قاعدة المعرفة',
        overview: 'نظرة عامة',
        liveChats: 'المحادثات المباشرة',
        knowledgeBase: 'قاعدة المعرفة',
        analytics: 'التحليلات',
        settings: 'الإعدادات',
        dashboardTitle: 'لوحة تحكم المسؤول',
        dashboardSubtitle: 'مراقبة أداء الذكاء الاصطناعي ومعالجة التصعيد البشري.',
        metrics: {
          activeConvos: 'المحادثات النشطة',
          resolutionRate: 'معدل الحل',
          humanEscalations: 'تصعيد بشري',
          avgResponse: 'متوسط وقت الرد'
        },
        recentEncounters: 'المواجهات الأخيرة',
        viewAll: 'عرض الكل'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // Force default language to match server
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    react: {
      useSuspense: false // Ensure consistency with standard React rendering
    }
  });

export default i18n;
