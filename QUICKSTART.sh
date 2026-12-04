#!/bin/bash

# Atelier Sommeil - Quick Start Setup Script

set -e

echo "🚀 Atelier Sommeil - Full-Stack Setup"
echo "======================================"
echo ""

# Check pnpm
if ! command -v pnpm &> /dev/null; then
    echo "📦 Installing pnpm..."
    npm install -g pnpm
fi

echo "✓ pnpm version: $(pnpm --version)"
echo ""

# Install dependencies
echo "📥 Installing dependencies..."
pnpm install
echo "✓ Dependencies installed"
echo ""

# Setup backend env
if [ ! -f "packages/backend/.env" ]; then
    echo "⚙️  Setting up backend environment..."
    cp packages/backend/.env.example packages/backend/.env
    echo "✓ Created packages/backend/.env (edit with your DB credentials)"
fi

# Setup frontend env
if [ ! -f "packages/frontend/.env" ]; then
    echo "⚙️  Setting up frontend environment..."
    cp packages/frontend/.env.example packages/frontend/.env
    echo "✓ Created packages/frontend/.env"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "📋 Next steps:"
echo ""
echo "1. Configure PostgreSQL:"
echo "   createdb atelier_sommeil"
echo "   psql atelier_sommeil < packages/backend/src/db.sql"
echo ""
echo "2. Update packages/backend/.env with your DB credentials"
echo ""
echo "3. Start development:"
echo "   pnpm dev"
echo ""
echo "   Or run separately:"
echo "   pnpm backend    # Backend on http://localhost:5000"
echo "   pnpm frontend   # Frontend on http://localhost:5173"
echo ""
echo "📚 Documentation: See README.md and MIGRATION.md"
