# MedLink - Quick Start Guide

## ⚡ 30-Second Overview

MedLink finds medicines at nearby pharmacies using prescription OCR.

**Tech Stack:** React + Vite (Frontend) | Node + Express (Backend) | Firebase (Database & Auth)

---

## 🚀 Running Locally (5 Minutes)

### Terminal 1: Backend
```bash
cd backend
npm install
cp .env.example .env
# ← Edit .env with Firebase credentials
npm start
```

**Success:** You'll see `🚀 Server running on http://localhost:5000`

### Terminal 2: Frontend
```bash
cd frontend
npm install
cp .env.example .env
# ← Edit .env with Firebase client config
npm run dev
```

**Success:** Browser opens to `http://localhost:5173`

---

## 🔑 Getting Firebase Credentials

### Backend Credentials (Firebase Admin SDK)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. **Settings** (⚙️) → **Service Accounts**
4. **Generate New Private Key** → Select JSON
5. Copy these values to `backend/.env`:
   - `FIREBASE_PROJECT_ID` = `project_id`
   - `FIREBASE_PRIVATE_KEY` = `private_key` (preserve \n)
   - `FIREBASE_CLIENT_EMAIL` = `client_email`

### Frontend Credentials (Firebase Client SDK)

1. Firebase Console → **Settings** → **Project Settings**
2. Scroll to **Your apps** → Web app config
3. Copy to `frontend/.env`:
   - `VITE_FIREBASE_API_KEY` = `apiKey`
   - `VITE_FIREBASE_AUTH_DOMAIN` = `authDomain`
   - `VITE_FIREBASE_PROJECT_ID` = `projectId`

---

## 🧪 Testing the App

### 1. Check Backend Health
```bash
curl http://localhost:5000/api/health
```
Should return: `{"status":"OK","timestamp":"..."}`

### 2. Check Frontend
Open http://localhost:5173 in browser

### 3. Upload Prescription
- HomeScreen → Upload prescription image
- OCR extracts medicines
- Select locality to find pharmacies

### 4. Admin Login
- URL: http://localhost:5173/admin/login
- Use Firebase credentials
- View dashboard stats

---

## 📁 Project Structure

```
backend/          → Node + Express server
  ├── config/     → Firebase setup
  ├── routes/     → API endpoints
  ├── services/   → Business logic
  └── server.js   → Main server

frontend/         → React + Vite app
  ├── src/
  │   ├── components/  → React components
  │   ├── pages/       → Page components
  │   ├── services/    → API client
  │   └── context/     → Auth context
  └── vite.config.js   → Build config
```

---

## 🔗 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/health` | GET | Server health check |
| `/api/ocr/extract` | POST | Extract medicines from prescription |
| `/api/medicines` | GET | Get all medicines |
| `/api/medicines/search` | GET | Search medicines by name |
| `/api/pharmacies` | GET | Find pharmacies |
| `/api/stock/availability` | POST | Check medicine availability |
| `/api/admin/stats` | GET | Get admin dashboard stats |

---

## 🐛 Troubleshooting

### Backend won't start
```
Error: "Missing required environment variables"
→ Check backend/.env - fill in Firebase credentials
```

### Frontend shows "API error"
```
Error: "Failed to fetch medicines"
→ Backend not running? Start it with: cd backend && npm start
→ Check VITE_API_URL in frontend/.env (should be http://localhost:5000/api)
```

### Login fails
```
Error: "Invalid credentials"
→ Create admin user in Firestore 'admins' collection
→ Must match Firebase Auth user UID
```

### Image upload fails
```
Error: "Failed to process prescription"
→ Image too large? Max 5MB
→ Invalid format? Use PNG or JPG
```

---

## 📝 Environment Files

**backend/.env**
```
PORT=5000
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMII...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@your-project-id.iam.gserviceaccount.com
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
```

---

## 🏗️ Build for Production

### Frontend Build
```bash
cd frontend
npm run build
# Creates dist/ folder - deploy to any static host
```

### Backend Deployment
```bash
cd backend
npm install
# Deploy to Node.js hosting (Render, Railway, etc.)
```

---

## 📱 Features

✅ **Upload & Extract**
- Drag-drop prescription image
- OCR extracts medicine names
- Shows extraction confidence

✅ **Find Pharmacies**
- Select your locality
- See nearby pharmacies
- Check medicine availability

✅ **Admin Dashboard**
- View statistics
- Manage pharmacies & medicines
- Track stock levels

✅ **Smart Search**
- Search medicines
- Filter by locality
- Sort by availability

---

## ❓ Common Tasks

### Check if running in production mode
```bash
# Backend
NODE_ENV=production npm start

# Frontend build for production
npm run build
```

### View logs
```bash
# Backend logs: check console output
# Frontend logs: browser DevTools Console (F12)
```

### Stop servers
```bash
# Press Ctrl+C in each terminal
```

### Clear data
```bash
# Delete all Firestore collections manually
# Or delete the project and create new
```

---

## 📚 Full Documentation

- **[README.md](README.md)** - Project overview
- **[SETUP.md](SETUP.md)** - Detailed setup guide
- **[REPAIRS.md](REPAIRS.md)** - Technical repair log

---

## ✨ Next: Deploy to Production

1. **Frontend:** Deploy `dist/` to Vercel/Netlify
2. **Backend:** Deploy to Render/Railway
3. **Update:** Change `VITE_API_URL` to production backend
4. **Monitor:** Check logs and user feedback

---

**Ready to go!** 🚀

Questions? Check terminal output and browser console for error details.
