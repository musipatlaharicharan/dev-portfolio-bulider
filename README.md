# DevFolio — Dev Portfolio Builder

A full-stack platform for developers to create, customize, and publish professional portfolios.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (running locally on port 27017)

### 1. Start Backend
```powershell
cd backend
npm install
npm run dev
# Runs on http://localhost:5000
```

### 2. Start Frontend
```powershell
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### Or use the combined startup script:
```powershell
.\run-dev.ps1
```

## 🔑 Default Admin Credentials
- Email: `admin@devportfolio.com`
- Password: `Admin@1234`
- Admin dashboard: http://localhost:5173/admin

## 📋 Features
- ✅ Register / Login with JWT auth
- ✅ Profile editor (bio, photo, contact, social)
- ✅ Education, Skills, Experience, Projects, Certifications
- ✅ 3 portfolio templates (Horizon, Clarity, Vivid)
- ✅ Color theme picker per template
- ✅ Live preview & publish to unique URL
- ✅ PDF résumé generation
- ✅ Admin dashboard with analytics

## 🌐 Workflow
`Register → Login → Complete Profile → Choose Template → Preview → Publish → Download Resume`

## 📁 Project Structure
```
resume-bulider/
├── backend/           # Express + MongoDB API
│   └── src/
│       ├── modules/
│       │   ├── auth/
│       │   ├── profile/
│       │   ├── portfolio/
│       │   ├── pdf/
│       │   ├── upload/
│       │   └── admin/
│       └── server.js
├── frontend/          # React + Vite SPA
│   └── src/
│       ├── pages/
│       ├── components/
│       ├── templates/
│       ├── context/
│       └── api/
└── run-dev.ps1
```
