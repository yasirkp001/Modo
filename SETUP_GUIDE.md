# 🚀 Full-Stack Setup Guide

Complete guide to get the Atelier Sommeil full-stack application running locally.

## 📋 Prerequisites

- **Node.js 16+** - [Download](https://nodejs.org/)
- **PostgreSQL 12+** - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/)
- **pnpm** - Installed globally (we'll install it)

## ⚡ Quick Start (5 minutes)

### 1. Clone & Navigate
```bash
cd /Users/master/Documents
git clone https://github.com/yasirkp001/Modo.git
cd Modo
git checkout fullstack
```

### 2. Run Setup Script
```bash
chmod +x QUICKSTART.sh
./QUICKSTART.sh
```

### 3. Configure Database
```bash
# macOS (Homebrew)
brew install postgresql
brew services start postgresql

# Create database
createdb atelier_sommeil

# Load schema
psql atelier_sommeil < packages/backend/src/db.sql
```

### 4. Start Servers
```bash
# Terminal 1
pnpm dev

# Or separately:
# Terminal 1: pnpm backend
# Terminal 2: pnpm frontend
```

✅ Done! Open http://localhost:5173

---

## 📦 Detailed Installation

### Step 1: Install pnpm

```bash
npm install -g pnpm
pnpm --version  # Should show 12.26.0+
```

### Step 2: Install Project Dependencies

```bash
cd /path/to/Modo
pnpm install
```

This installs dependencies for both frontend and backend packages.

### Step 3: Setup PostgreSQL

**macOS:**
```bash
brew install postgresql
brew services start postgresql

# Verify
psql --version
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib

# Verify
psql --version
```

**Windows:**
- Download from https://www.postgresql.org/download/windows/
- Run installer
- Remember password for `postgres` user

### Step 4: Create Database

```bash
# Create database
createdb atelier_sommeil

# Connect and load schema
psql atelier_sommeil < packages/backend/src/db.sql

# Verify tables
psql atelier_sommeil -c "\dt"
```

Output should show 3 tables: `products`, `settings`, `users`

### Step 5: Configure Environment

**Backend:**
```bash
cd packages/backend
cp .env.example .env

# Edit .env
nano .env
# Or use your editor to set:
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=atelier_sommeil
# DB_USER=postgres
# DB_PASSWORD=YOUR_PASSWORD
```

**Frontend:**
```bash
cd packages/frontend
cp .env.example .env

# Leave as default or customize
# VITE_API_URL=http://localhost:5000/api
```

### Step 6: Verify Setup

```bash
# Check backend can connect to DB
cd packages/backend
node src/index.js

# Should see:
# ✓ Backend running on http://localhost:5000
# ✓ CORS enabled for http://localhost:5173
```

Stop it (Ctrl+C) if successful.

---

## 🎮 Running Development Servers

### Option A: Run Both Servers

```bash
# From project root
pnpm dev

# Runs both frontend and backend in parallel
# Backend: http://localhost:5000
# Frontend: http://localhost:5173
```

### Option B: Run Separately

```bash
# Terminal 1 - Backend
pnpm backend

# Terminal 2 - Frontend
pnpm frontend
```

### Option C: Using Docker

```bash
docker-compose up
```

---

## 🌐 API Endpoints Reference

### Health
```
GET http://localhost:5000/api/health
```

### Products
```
GET    http://localhost:5000/api/products
POST   http://localhost:5000/api/products
PUT    http://localhost:5000/api/products/:id
DELETE http://localhost:5000/api/products/:id
```

### Settings
```
GET  http://localhost:5000/api/settings
POST http://localhost:5000/api/settings
```

---

## 🛠️ Common Tasks

### Add a Package to Frontend
```bash
pnpm add -C packages/frontend package-name
```

### Add a Package to Backend
```bash
pnpm add -C packages/backend package-name
```

### Build Production
```bash
pnpm build
```

### View Database
```bash
psql atelier_sommeil

# Useful commands:
\dt                           # List tables
SELECT * FROM products;       # View products
SELECT * FROM settings;       # View settings
\q                           # Quit
```

### Reset Database
```bash
dropdb atelier_sommeil
createdb atelier_sommeil
psql atelier_sommeil < packages/backend/src/db.sql
```

---

## 🐛 Troubleshooting

### "pnpm: command not found"
```bash
npm install -g pnpm
```

### "PostgreSQL: connection refused"
```bash
# macOS
brew services start postgresql

# Linux
sudo systemctl start postgresql
```

### "Database 'atelier_sommeil' does not exist"
```bash
createdb atelier_sommeil
psql atelier_sommeil < packages/backend/src/db.sql
```

### "Cannot find module 'express'"
```bash
cd packages/backend
pnpm install
```

### "Cannot find module '@vitejs/plugin-react'"
```bash
cd packages/frontend
pnpm install
```

### CORS Error in Frontend
Check `packages/backend/.env`:
```
FRONTEND_URL=http://localhost:5173
```

If using Docker or different port, update accordingly.

### Port Already in Use
```bash
# Kill process using port 5000
lsof -ti:5000 | xargs kill -9

# Kill process using port 5173
lsof -ti:5173 | xargs kill -9
```

---

## 📚 Next Steps

1. ✅ Local development setup complete
2. ⏳ [Add Admin Authentication](docs/authentication.md)
3. ⏳ [Connect Admin Panel to API](docs/admin-api.md)
4. ⏳ [Deploy to Production](docs/deployment.md)
5. ⏳ [Setup CI/CD Pipeline](docs/ci-cd.md)

---

## 📞 Support

For issues, check:
- `README.md` - Project overview
- `MIGRATION.md` - Migrating from old setup
- Backend logs: Terminal where you ran `pnpm backend`
- Frontend logs: Browser console (F12)

---

## 🔐 Security Checklist

Before production:
- [ ] Change `JWT_SECRET` in backend
- [ ] Use strong database password
- [ ] Enable HTTPS
- [ ] Setup environment variables on hosting
- [ ] Enable database backups
- [ ] Add rate limiting to API
- [ ] Validate all user inputs

---

**Version:** 1.0.0  
**Last Updated:** Dec 2024  
**Branch:** `fullstack`
