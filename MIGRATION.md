# Migration Guide: From Frontend-Only to Full-Stack

This guide explains how to migrate from the old `atelier-sommeil` frontend-only setup to the new full-stack monorepo.

## What Changed

### Before (npm)
```
atelier-sommeil/
├── src/
├── public/
├── package.json (uses npm)
└── Admin data: localStorage only
```

### After (pnpm monorepo)
```
atelier-sommeil-new/
├── packages/frontend/     # Same React app, now with API client
├── packages/backend/      # New Express API server
├── pnpm-workspace.yaml    # Monorepo config
└── package.json (uses pnpm)
```

## Migration Steps

### 1. Install pnpm
```bash
npm install -g pnpm
pnpm --version  # Should be 12.26.0 or higher
```

### 2. Install Dependencies
```bash
cd /Users/master/Documents/atelier-sommeil-new
pnpm install
```

### 3. Setup PostgreSQL

**On macOS (using Homebrew):**
```bash
brew install postgresql
brew services start postgresql

createdb atelier_sommeil
psql atelier_sommeil < packages/backend/src/db.sql
```

**On Linux:**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql

sudo -u postgres createdb atelier_sommeil
psql atelier_sommeil < packages/backend/src/db.sql
```

### 4. Configure Environment

```bash
# Backend
cp packages/backend/.env.example packages/backend/.env
# Edit and set DB credentials

# Frontend
cp packages/frontend/.env.example packages/frontend/.env
```

### 5. Data Migration (from localStorage to PostgreSQL)

The old localStorage data will still work in the frontend temporarily. To migrate:

1. Export localStorage data from the old admin panel
2. Create a migration script in the backend to import it
3. Update AdminPanel.jsx to use API calls instead of localStorage

**Example:**
```javascript
// AdminPanel.jsx - Update getSetting() to use API
export async function getSetting(key) {
  try {
    const response = await api.get('/settings');
    return response.data[key] ?? DEFAULT_SETTINGS[key] ?? '';
  } catch {
    return DEFAULT_SETTINGS[key] ?? '';
  }
}
```

### 6. Run Development Servers

```bash
# Terminal 1: Start both servers in parallel
pnpm dev

# Or separately:

# Terminal 1: Backend
pnpm backend

# Terminal 2: Frontend
pnpm frontend
```

### 7. Update Git Remote

```bash
cd /Users/master/Documents/atelier-sommeil-new
git init
git remote add origin https://github.com/yasirkp001/Modo.git
git add .
git commit -m "Migration: Convert to pnpm monorepo with Express backend"
git push -u origin main
```

## API Migration in Components

### Before (localStorage):
```javascript
import { getSetting } from './AdminPanel';

const products = [];
for (let i = 1; i <= 15; i++) {
  const name = getSetting(`bed_${i}_name`);
  if (name) {
    products.push({ name, ... });
  }
}
```

### After (API):
```javascript
import api from './api';

const fetchProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};
```

## Admin Panel Updates

The admin panel needs to migrate from localStorage to API calls:

```javascript
// Save to backend instead of localStorage
const handleSave = async () => {
  try {
    await api.post('/settings', values);
    // Also save products
    for (const product of products) {
      await api.post('/products', product);
    }
  } catch (error) {
    console.error('Save failed:', error);
  }
};
```

## Production Deployment

### Backend Deployment (Heroku, Railway, etc.)
```bash
# Set env vars on hosting platform
DATABASE_URL=postgresql://...
JWT_SECRET=your-secure-secret
FRONTEND_URL=https://your-domain.com

npm run build
npm start
```

### Frontend Deployment (Vercel, Netlify, etc.)
```bash
# Set env var
VITE_API_URL=https://api.your-domain.com

pnpm build
# Deploy dist/ folder
```

## Troubleshooting

### "pnpm: command not found"
```bash
npm install -g pnpm
```

### PostgreSQL connection refused
```bash
# Check if PostgreSQL is running
brew services list  # macOS
systemctl status postgresql  # Linux

# Restart if needed
brew services restart postgresql  # macOS
```

### CORS errors in frontend
Check `packages/backend/.env`:
```
FRONTEND_URL=http://localhost:5173  # development
FRONTEND_URL=https://your-domain.com  # production
```

### "Cannot find module 'axios'"
```bash
pnpm add -C packages/frontend axios
```

## Next Steps

1. ✅ Install dependencies
2. ✅ Setup PostgreSQL
3. ✅ Start development servers
4. ⏳ Migrate admin panel to use API
5. ⏳ Add authentication (JWT)
6. ⏳ Setup CI/CD pipeline
7. ⏳ Deploy to production

See `README.md` for full documentation.
