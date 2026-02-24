# MedLink - Setup and Deployment Guide

## Overview
MedLink is a full-stack application for finding medicines nearby using prescription OCR and pharmacy location discovery.

**Stack:**
- Frontend: React 18 + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: Firebase Firestore
- Authentication: Firebase Auth

---

## ✅ Project Status

### Completed Fixes
✓ Created missing Vite configuration (`vite.config.js`)
✓ Created missing `public/index.html` entry point
✓ Created Tailwind CSS configuration (`tailwind.config.js`)
✓ Created PostCSS configuration (`postcss.config.js`)
✓ Enhanced Firebase error handling with env validation
✓ Improved API client with error handling
✓ Enhanced component error handling (Dashboard, PharmacySearch)
✓ Added security checks to AuthContext
✓ Created `.env.example` files for both frontend and backend
✓ Frontend builds successfully ✓
✓ Backend starts with proper error messages ✓

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn
- Firebase project with Firestore database
- Firebase Admin SDK credentials

### Step 1: Backend Setup

```bash
cd backend

# Install dependencies (if not already installed)
npm install

# Copy example env file and configure
cp .env.example .env

# Edit .env and add your Firebase credentials:
# - FIREBASE_PROJECT_ID
# - FIREBASE_PRIVATE_KEY (with \n escaping preserved)
# - FIREBASE_CLIENT_EMAIL
# - PORT (default 5000)
```

**Firebase credentials location:**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Project Settings → Service Accounts
3. Generate new private key (JSON)
4. Copy the values into your `.env` file

**Important:** The private key must preserve the `\n` newline characters:
```
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvQ...\n-----END PRIVATE KEY-----\n"
```

### Step 2: Frontend Setup

```bash
cd frontend

# Install dependencies (if not already installed)
npm install

# Copy example env file and configure
cp .env.example .env

# Edit .env and add your Firebase client config:
# - VITE_FIREBASE_API_KEY
# - VITE_FIREBASE_AUTH_DOMAIN
# - VITE_FIREBASE_PROJECT_ID
# - VITE_API_URL (default http://localhost:5000/api)
```

**Firebase client config location:**
1. Firebase Console → Project Settings → General
2. Scroll to "Your apps" section
3. Web app credentials (apiKey, authDomain, projectId, etc.)

---

## 🏃 Running the Application

### Terminal 1: Start Backend
```bash
cd backend
npm start
```

Expected output:
```
✓ Firebase Admin initialized successfully
✓ Database initialization complete
🚀 Server running on http://localhost:5000
📍 API: http://localhost:5000/api
```

### Terminal 2: Start Frontend
```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.4.21  ready in 123 ms
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Access the app at: **http://localhost:5173**

---

## 📱 Features

### User Features
1. **Upload Prescription**
   - Upload prescription image
   - OCR extracts medicine names
   - Lists detected medicines

2. **Find Pharmacies**
   - Select your locality
   - See available pharmacies
   - Check medicine availability %
   - View distance and ratings

### Admin Features
1. **Dashboard**
   - Total pharmacies count
   - Total medicines count
   - Stock entries overview
   - Low stock alerts

2. **Admin Login**
   - Email/password authentication via Firebase
   - Role-based access control

---

## 🔧 Available Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start with auto-reload
```

### Frontend
```bash
npm run dev        # Start development server on port 5173
npm run build      # Build for production (creates dist/)
npm run preview    # Preview production build locally
```

---

## 📊 API Endpoints

### Public Endpoints
- `GET /api/health` - Health check
- `POST /api/ocr/extract` - Extract medicine names from prescription image
- `GET /api/medicines` - Get all medicines
- `GET /api/medicines/search?query=...` - Search medicines
- `GET /api/pharmacies` - Get pharmacies (with locality/location filtering)
- `POST /api/stock/availability` - Check medicine availability in pharmacies

### Protected Endpoints (require Bearer token)
- `GET /api/admin/stats` - Get admin dashboard statistics
- `POST /api/admin/pharmacies` - Create pharmacy
- `PUT /api/admin/pharmacies/:id` - Update pharmacy
- `DELETE /api/admin/pharmacies/:id` - Delete pharmacy
- `POST /api/admin/medicines` - Create medicine
- `PUT /api/admin/medicines/:id` - Update medicine
- `DELETE /api/admin/medicines/:id` - Delete medicine
- `PUT /api/admin/stocks` - Update stock

---

## 🗄️ Database Structure

### Firestore Collections

**`medicines`**
```javascript
{
  brand: "string",         // Brand name
  generic: "string",       // Generic name
  category: "string",      // Drug category
  mrp: number,            // Maximum retail price
  rx: boolean,            // Prescription required
  createdAt: timestamp
}
```

**`pharmacies`**
```javascript
{
  name: "string",
  locality: "string",
  latitude: number,
  longitude: number,
  contact: "string",
  openingHours: "string",
  rating: number,
  createdAt: timestamp
}
```

**`stocks`**
```javascript
{
  pharmacyId: "string",      // Reference to pharmacy
  medicineId: "string",      // Reference to medicine
  quantity: number,          // Available quantity
  lastUpdated: timestamp
}
```

**`admins`**
```javascript
{
  uid: "string",            // Firebase Auth UID
  role: "admin",
  email: "string",
  createdAt: timestamp
}
```

---

## 🛡️ Security Notes

1. **Never commit `.env` files** - Use `.env.example` for templates
2. **Firebase credentials** - Keep private keys secure
3. **CORS** - Currently allows all origins for development
4. **Admin access** - Requires Firebase Auth + admin role in Firestore

---

## 🐛 Troubleshooting

### Backend won't start
**Error:** "Missing required environment variables"
- **Solution:** Copy .env.example to .env and fill in Firebase credentials

**Error:** "Failed to parse private key"
- **Solution:** Ensure FIREBASE_PRIVATE_KEY preserves \n characters

### Frontend won't load medicines
**Error:** "Failed to fetch medicines"
- **Solution:** 
  - Ensure backend is running on port 5000
  - Check VITE_API_URL in .env (should be http://localhost:5000/api)
  - Check browser console for CORS errors

### Upload not working
**Error:** "Failed to process prescription"
- **Solution:** Ensure image is less than 5MB and is a valid image format

### Admin login fails
**Error:** "Invalid credentials"
- **Solution:**
  - Verify Firebase email/password are set up
  - Check admin role exists in `admins` collection in Firestore
  - User's uid must match a document in `admins` collection

---

## 📦 Deployment

### Build Frontend
```bash
cd frontend
npm run build
# Creates dist/ folder for static hosting
```

### Deploy to Production
1. **Frontend:** Deploy `dist/` to any static host (Vercel, Netlify, AWS S3, etc.)
2. **Backend:** Deploy to Node.js hosting (Render, Railway, AWS EC2, Heroku, etc.)

Update `VITE_API_URL` in frontend to production backend URL

---

## 📝 Development Notes

- **OCR Service:** Uses Tesseract.js for prescription text extraction
- **Image Upload:** Max 5MB, stored in memory during processing
- **Location:** Currently configured for Hyderabad, India
- **Distance Calculation:** Uses Haversine formula for geolocation

---

## ✨ Next Steps

1. Set up Firebase project
2. Configure `.env` files with credentials
3. Start backend
4. Start frontend
5. Create test admin user in Firestore
6. Upload test prescription image
7. Search for medicines and pharmacies

---

**Questions?** Check the browser console and server logs for detailed error messages.
