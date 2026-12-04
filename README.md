# Atelier Sommeil - Full-Stack E-Commerce Platform

Modern mattress & bed e-commerce platform built with React, Express, and PostgreSQL.

## 📦 Project Structure

```
atelier-sommeil/
├── packages/
│   ├── frontend/          # React + Vite + Tailwind
│   └── backend/           # Express.js + PostgreSQL
├── pnpm-workspace.yaml
└── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- pnpm (installed globally)
- PostgreSQL 12+

### 1. Install Dependencies

```bash
# Install workspace dependencies
pnpm install
```

### 2. Setup Backend

```bash
# Copy env template
cp packages/backend/.env.example packages/backend/.env

# Edit .env with your database credentials
nano packages/backend/.env
```

**Setup PostgreSQL:**

```bash
# Create database
createdb atelier_sommeil

# Run migrations
psql atelier_sommeil < packages/backend/src/db.sql
```

### 3. Setup Frontend

```bash
# Copy env template
cp packages/frontend/.env.example packages/frontend/.env
```

### 4. Start Development Server

```bash
# Start both frontend and backend in parallel
pnpm dev

# Or run separately:
pnpm backend    # Starts backend on http://localhost:5000
pnpm frontend   # Starts frontend on http://localhost:5173
```

## 📋 API Endpoints

### Products
- `GET /api/products` - Fetch all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Settings
- `GET /api/settings` - Fetch all settings
- `POST /api/settings` - Save settings

### Health
- `GET /api/health` - Backend health check

## 🗄️ Database Schema

### products table
```sql
id, name, subtitle, tag, image, category, price, created_at, updated_at
```

### settings table
```sql
id, key, value, created_at, updated_at
```

### users table (future)
```sql
id, email, password_hash, role, created_at
```

## 🛠️ Development

### Build Production

```bash
# Build all packages
pnpm build

# Build specific package
pnpm -C packages/frontend build
pnpm -C packages/backend build
```

### Add Dependencies

```bash
# Add to frontend
pnpm add -C packages/frontend package-name

# Add to backend
pnpm add -C packages/backend package-name
```

## 📱 Features

- ✅ Dynamic product management (admin panel)
- ✅ Image upload with base64 storage
- ✅ Responsive design (mobile-first)
- ✅ Settings management
- ✅ RESTful API
- ⏳ Admin authentication (JWT)
- ⏳ Order management
- ⏳ Email notifications

## 🔐 Security Notes

- Change `JWT_SECRET` in production
- Use environment variables for sensitive data
- Enable HTTPS in production
- Validate all inputs server-side
- Use parameterized queries (already implemented)

## 📝 License

Proprietary - Atelier Sommeil 2024
