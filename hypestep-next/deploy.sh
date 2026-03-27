#!/bin/bash
# ============================================================
# EliteShoes — VPS Deploy Script
# Run this on your VPS after pulling from Git
# ============================================================

set -e

APP_DIR="/var/www/eliteshoes"
PORT=3000

echo "🚀 Deploying EliteShoes..."

# Navigate to app directory
cd $APP_DIR

# Pull latest code from Git
echo "📦 Pulling latest code..."
git pull origin main

# Install dependencies
echo "📥 Installing dependencies..."
npm ci --production=false

# Build Next.js
echo "🔨 Building Next.js app..."
npm run build

# Restart with PM2
echo "♻️  Restarting with PM2..."
pm2 reload eliteshoes 2>/dev/null || pm2 start npm --name "eliteshoes" -- start

echo "✅ Deploy complete! App running on port $PORT"
