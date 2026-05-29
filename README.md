# ✨ AI SaaS Content Generator

A full-stack AI-powered content generation web app that creates blog posts, LinkedIn posts, emails, Instagram captions, and Twitter threads using the Groq LLM API.

## 🌐 Live Demo
[ai-content-generator-gamma-flax.vercel.app](https://ai-content-generator-gamma-flax.vercel.app)

## 🚀 Features
- 🔐 User Authentication (Login / Signup) using Firebase Auth
- ⚡ AI content generation powered by Groq (Llama 3)
- 📝 5 content types: Blog Post, LinkedIn, Email, Instagram Caption, Twitter Thread
- 🎨 Tone selector: Professional, Casual, Funny, Inspirational, Formal
- 📏 Length control: Short, Medium, Long
- 📜 Generation history saved per user
- 📋 Copy to clipboard
- 📱 Clean SaaS-style UI

## 🛠️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React, Axios |
| Backend | Node.js, Express |
| AI API | Groq (Llama 3.3 70B) |
| Auth | Firebase Authentication |
| Storage | localStorage |
| Deployment | Vercel (frontend), Render (backend) |

## 📁 Project Structure

ai-content-generator/
├── frontend/          # React app
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── Login.js
│   │   ├── Login.css
│   │   └── firebase.js
│   └── package.json
├── backend/           # Node.js + Express
│   ├── server.js
│   └── package.json
└── README.md

## ⚙️ Run Locally

### Backend
```bash
cd backend
npm install
# Create .env file with:
# GROQ_API_KEY=your_groq_api_key
# PORT=5000
node server.js
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## 👩‍💻 Author
**Pavani Thamma**  
B.Tech 4th Year | Aspiring AI Engineer  
[GitHub](https://github.com/pavanithamma)