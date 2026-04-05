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
        training: 'Training...',
        trainComplete: 'Knowledge base successfully re-indexed and trained!',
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
        viewAll: 'View All',
        chatTranscript: 'Transcript',
        activeWithAi: 'Currently Active with AI Agent',
        takeoverPlaceholder: 'Take over conversation to reply...',
        takeover: 'Takeover',
        docEntries: 'Document Entries',
        docManage: 'Manage the knowledge chunks your AI has access to.',
        addEntry: '+ Add Entry',
        chatVolume: 'Chat Volume (Weekly)',
        days: {
          mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun'
        },
        resolutionBreakdown: 'Resolution Breakdown',
        resolvedAuto: 'Resolved autonomously',
        escalatedHuman: 'Escalated to Human',
        droppedUnresolved: 'Dropped / Unresolved',
        agentBehavior: 'Agent Behavior',
        agentConfig: 'Configure how the AI agent responds to users and triggers actions.',
        autoEscalation: 'Auto-Escalation',
        autoEscalationDesc: 'Automatically forward the chat session to a human agent if negative sentiment is detected in user messages.',
        strictContext: 'Strict Context Enforcement',
        strictContextDesc: 'Forces the AI to only answer using provided Knowledge Base content, rejecting general open-ended questions.',
        greetingConfig: 'Greeting Configuration',
        greetingDefault: "Hello! I'm your AI Support Agent. How can I help you today?",
        saveChanges: 'Save Changes'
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
        training: 'جاري التدريب...',
        trainComplete: 'تمت إعادة فهرسة قاعدة المعرفة وتدريبها بنجاح!',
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
        viewAll: 'عرض الكل',
        chatTranscript: 'سجل المحادثة',
        activeWithAi: 'نشط حالياً مع المساعد الذكي',
        takeoverPlaceholder: 'تولى المحادثة للرد...',
        takeover: 'تولي',
        docEntries: 'إدخالات المستندات',
        docManage: 'إدارة وحدات المعرفة التي يمكن للمساعد الذكي الوصول إليها.',
        addEntry: '+ إضافة إدخال',
        chatVolume: 'حجم المحادثات (أسبوعي)',
        days: {
          mon: 'الاثنين', tue: 'الثلاثاء', wed: 'الأربعاء', thu: 'الخميس', fri: 'الجمعة', sat: 'السبت', sun: 'الأحد'
        },
        resolutionBreakdown: 'تحليل الاستجابات',
        resolvedAuto: 'تم الحل تلقائياً',
        escalatedHuman: 'تم التصعيد لبشري',
        droppedUnresolved: 'متروكة / لم تحل',
        agentBehavior: 'سلوك المساعد',
        agentConfig: 'تكوين كيفية استجابة المساعد الذكي للمستخدمين وتشغيل الإجراءات.',
        autoEscalation: 'التصعيد التلقائي',
        autoEscalationDesc: 'توجيه جلسة المحادثة تلقائيًا إلى وكيل بشري إذا تم اكتشاف مشاعر سلبية شديدة في رسائل المستخدم.',
        strictContext: 'الفرض الصارم للسياق',
        strictContextDesc: 'إجبار المساعد الذكي على الإجابة حصريًا باستخدام محتوى قاعدة المعرفة المقدم، ورفض الأسئلة العامة المفتوحة.',
        greetingConfig: 'تكوين الترحيب',
        greetingDefault: "أهلاً بك! أنا مساعد الدعم الذكي الخاص بك. كيف يمكنني مساعدتك اليوم؟",
        saveChanges: 'حفظ التغييرات'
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
