# 🤖 AKAI - AI Customer Support Agent

AKAI is a professional, high-performance AI customer support system built with **Next.js**, featuring a local RAG (Retrieval Augmented Generation) pipeline and full Arabic/English localization.

## ✨ Key Features

- **🌍 Bi-directional Support (LTR/RTL)**: Full Arabic and English interface with automatic direction switching.
- **🧠 Local AI (Ollama)**: Powered by local LLMs via Ollama, ensuring data privacy and zero API costs.
- **📚 Integrated RAG**: Real-time context retrieval from a local Knowledge Base.
- **🛡️ Admin Console**:
  - Live Chat Monitoring
  - Knowledge Base Management
  - AI Analytics Dashboard
  - Behavior Configuration
- **🎨 Premium UI**: Dark/Light mode support, modern glassmorphism, and smooth Framer Motion animations.
- **🚀 Static Hosting Ready**: Optimized for GitHub Pages or Firebase Hosting.

## 🛠️ Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [Ollama](https://ollama.com/) (Running locally)

### 2. Setup Ollama
To allow your browser to talk to the local AI from a static site, you must set the allowed origins:
```powershell
# Windows PowerShell
$env:OLLAMA_ORIGINS="*"; ollama serve
```

### 3. Installation
```bash
git clone https://github.com/akai700/AKAI.git
cd AKAI
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the result.

## 📦 Deployment

This project is configured for **Static Export**.

1.  **Build**: `npm run build`
2.  The static files will be in the `/out` directory.
3.  Deploy to **GitHub Pages** or **Firebase Hosting**.

## 📝 Configuration
Knowledge base entries are stored in `src/data/knowledgeBase.json`. Add your own FAQs there to train the agent's context.
