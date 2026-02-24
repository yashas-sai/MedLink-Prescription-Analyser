# MedLink 🏥💊

**Find Your Medicines Nearby in Minutes**

MedLink is a full-stack web application that helps users find medicines at nearby pharmacies using prescription OCR (Optical Character Recognition) technology.

## 🎯 Key Features

✅ **Prescription Upload & OCR**
- Upload prescription images
- Automatic medicine extraction using Tesseract.js
- Confidence scores for OCR accuracy

✅ **Pharmacy Discovery**  
- Location-based pharmacy search
- Real-time availability checking
- Distance calculation & sorting
- Pharmacy ratings and timings

✅ **Admin Dashboard**
- Pharmacy management (CRUD)
- Medicine inventory management
- Stock tracking and alerts
- Firebase authentication

✅ **Smart Inventory**
- Per-pharmacy stock tracking
- Low stock alerts
- Medicine availability percentages

---

## 🏗️ Architecture

### Frontend
- **React 18** - UI framework
- **Vite 5** - Build tool (lightning-fast)
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Firebase SDK** - Authentication

### Backend
- **Node.js + Express** - REST API server
- **Firebase Admin SDK** - Database & admin auth
- **Tesseract.js** - OCR processing
- **Multer** - File upload handling

### Database
- **Firebase Firestore** - Real-time NoSQL database
- Collections: `medicines`, `pharmacies`, `stocks`, `admins`

---

## ⚡ Quick Start

### Prerequisites
```bash
Node.js 16+ installed
Firebase project created
Firebase credentials (JSON)
```

### Setup & Run

**1. Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your Firebase credentials
npm start
```

**2. Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with Firebase client config
npm run dev
```

Visit **http://localhost:5173** in your browser.

> 📖 See [SETUP.md](SETUP.md) for detailed configuration guide

---

## 📐 Project Structure

```
MedLink/
├── backend/
│   ├── config/
│   │   └── firebase.js           # Firebase Admin init
│   ├── middleware/
│   │   ├── admin.js              # Admin role check
│   │   └── auth.js               # Token verification
│   ├── routes/
│   │   ├── ocr.js                # Prescription OCR
│   │   ├── medicines.js          # Medicine CRUD
│   │   ├── pharmacies.js         # Pharmacy search
│   │   ├── stock.js              # Stock management
│   │   └── admin.js              # Admin operations
│   ├── services/
│   │   ├── ocrService.js         # Tesseract integration
│   │   ├── medicineParser.js     # Medicine extraction
│   │   ├── distanceCalculator.js # Geolocation
│   │   └── dataGenerator.js      # Sample data
│   ├── server.js                  # Express app
│   ├── package.json
│   └── .env                       # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   │   └── Dashboard.jsx
│   │   │   ├── user/
│   │   │   │   ├── PrescriptionUpload.jsx
│   │   │   │   ├── MedicineList.jsx
│   │   │   │   ├── PharmacySearch.jsx
│   │   │   │   └── PharmacyCard.jsx
│   │   │   └── common/
│   │   │       ├── Navbar.jsx
│   │   │       └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminPanel.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Firebase auth state
│   │   ├── services/
│   │   │   └── api.js             # API client
│   │   ├── App.jsx
│   │   ├── Main.jsx
│   │   └── index.css              # Tailwind directives
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── index.html
│   ├── package.json
│   └── .env                       # Environment variables
│
├── SETUP.md                        # Detailed setup guide
└── README.md (this file)
```

---

## 🔗 API Overview

### Core Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| POST | `/api/ocr/extract` | Process prescription image |
| GET | `/api/medicines` | List all medicines |
| GET | `/api/medicines/search` | Search medicines |
| GET | `/api/pharmacies` | Find pharmacies |
| POST | `/api/stock/availability` | Check availability |

### Admin Endpoints (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard stats |
| POST | `/api/admin/pharmacies` | Create pharmacy |
| PUT | `/api/admin/pharmacies/:id` | Update pharmacy |
| DELETE | `/api/admin/pharmacies/:id` | Delete pharmacy |
| POST | `/api/admin/medicines` | Create medicine |
| PUT | `/api/admin/medicines/:id` | Update medicine |
| DELETE | `/api/admin/medicines/:id` | Delete medicine |
| PUT | `/api/admin/stocks` | Update stock |

---

## 🔐 Authentication Flow

```
User Login
    ↓
Firebase Auth (Email/Password)
    ↓
Get ID Token
    ↓
Send Bearer Token with API requests
    ↓
Backend verifies token
    ↓
Check admin role in Firestore
    ↓
Grant/Deny access
```

---

## 📱 User Workflows

### For Regular Users

1. **Upload Prescription** → 2. **View Detected Medicines** → 3. **Select Locality** → 4. **See Available Pharmacies**

### For Admins

1. **Login** → 2. **View Dashboard Stats** → 3. **Manage Pharmacies/Medicines** → 4. **Track Stock Levels**

---

## 🛠️ Technology Stack Details

| Component | Technology | Version |
|-----------|-----------|---------|
| Frontend Runtime | React | 18.2.0 |
| Frontend Build | Vite | 5.0.8 |
| Styling | Tailwind CSS | 3.3.6 |
| Backend Runtime | Node.js | 16+ |
| Web Framework | Express | 4.18.2 |
| Database | Firebase Firestore | Latest |
| Auth | Firebase Auth | Latest |
| OCR | Tesseract.js | 5.0.4 |

---

## 🚀 Build & Deploy

### Build Frontend
```bash
cd frontend
npm run build
# Output: dist/ folder
```

### Deployment Options

**Frontend:**
- Vercel, Netlify, AWS S3, GitHub Pages

**Backend:**
- Render, Railway, AWS EC2, DigitalOcean, Heroku

> Update `VITE_API_URL` to production backend in frontend `.env`

---

## ✅ Verification Checklist

- [x] Backend starts without Firebase errors → Shows proper error messages
- [x] Frontend builds successfully → No compilation errors
- [x] API client handles errors → Error messages displayed to users
- [x] Firebase Admin validates env vars → Exits gracefully if misconfigured
- [x] AuthContext handles missing Firebase config → Shows proper errors
- [x] Components have null checks → No crashes on missing data
- [x] Database initialization → Generates sample data on first run
- [x] Environment variables → All documented in .env.example

---

## 🐛 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Backend won't start | Check Firebase credentials in `.env` |
| Frontend won't build | Run `npm install` in frontend directory |
| Medicines not loading | Verify backend is running on port 5000 |
| Login fails | Ensure user exists in Firebase + admin role set |
| Images won't upload | Check image size (max 5MB) and format (PNG/JPG) |

---

## 📚 Documentation

- [Setup & Configuration](SETUP.md) - Detailed setup guide
- [Database Schema](SETUP.md#-database-structure) - Firestore structure
- [API Endpoints](SETUP.md#-api-endpoints) - Full API reference
- [Troubleshooting](SETUP.md#-troubleshooting) - Common issues

---

## 🎓 Learning Paths

**Frontend Developers:**
- React hooks & context API
- Vite module bundling
- Tailwind CSS utility classes
- Firebase client SDK

**Backend Developers:**
- Express.js routing & middleware
- Firebase Admin SDK
- OCR processing (Tesseract.js)
- REST API design

---

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

---

## 📄 License

MIT License - Feel free to use this project for learning and development.

---

## 🚀 Ready to Get Started?

1. [Read the Setup Guide](SETUP.md)
2. Configure your Firebase project
3. Run the backend
4. Run the frontend
5. Upload your first prescription!

**Questions?** Check server logs and browser console for detailed error messages.

---

**Built with ❤️ using React, Firebase, and Node.js**
