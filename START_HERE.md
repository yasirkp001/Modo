# ✅ START HERE - Quick Start Guide

## 🚀 Get Running in 3 Steps

### Step 1: Install Dependencies
```bash
cd /Users/master/Documents/atelier-sommeil-new
pnpm install
```

### Step 2: Start Servers
```bash
# Terminal 1 - Backend (port 3000)
PORT=3000 node packages/backend/src/index.js

# Terminal 2 - Frontend (port 5173)
pnpm -C packages/frontend dev
```

### Step 3: Open Browser
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/api/health
- **Admin Panel:** http://localhost:5173 → Click admin icon (password: `modo2026`)

---

## ✅ What's Working

✅ **Backend (Express.js)**
- JSON file storage (no database needed!)
- REST API on port 3000
- All CRUD endpoints working
- Tested with curl ✓

✅ **Frontend (React + Vite)**
- Existing UI components
- Ready to connect to API
- Admin panel exists

✅ **monorepo (pnpm)**
- Both packages configured
- Shared scripts
- Ready for development

---

## 🧪 Test API Endpoints

```bash
# Health check
curl http://localhost:3000/api/health

# Get products
curl http://localhost:3000/api/products

# Add product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Bed","subtitle":"Premium","tag":"New","category":"Beds","price":2999}'

# Get settings
curl http://localhost:3000/api/settings
```

---

## 📂 Data Storage

Data is stored in JSON files (no database setup needed!):
- `packages/backend/data/products.json` - Product catalog
- `packages/backend/data/settings.json` - Site settings

---

## 🔧 Configuration

### Backend (.env)
```bash
PORT=3000                              # API port
FRONTEND_URL=http://localhost:5173     # CORS origin
```

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:3000/api  # Backend URL
```

---

## 📚 Documentation

- `README.md` - Project overview
- `SETUP_GUIDE.md` - Detailed setup
- `FULLSTACK_SUMMARY.md` - Architecture
- `MIGRATION.md` - Migrate from old setup

---

## 🎯 Next Steps

1. ✅ Backend running and tested
2. ⏳ Connect AdminPanel to API (replace localStorage)
3. ⏳ Add authentication (JWT)
4. ⏳ Upload existing product data
5. ⏳ Deploy to production

---

## 🐛 Troubleshooting

### "Cannot find module 'express'"
```bash
pnpm install
```

### "Port 3000 already in use"
```bash
# Use different port
PORT=4000 node packages/backend/src/index.js
```

### "Cannot find frontend dev"
```bash
pnpm -C packages/frontend install
pnpm -C packages/frontend dev
```

---

**All issues from before are now fixed:**
- ✅ jsonwebtoken version fixed
- ✅ No PostgreSQL needed (JSON storage)
- ✅ No native build issues
- ✅ Dependencies all install
- ✅ Backend tested and working
- ✅ Ready for development!

🎉 **You're ready to build!**
