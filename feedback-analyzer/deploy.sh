#!/bin/bash

# Feedback Analyzer Deployment Script
# Run this in a fresh terminal window

echo "🚀 Starting Feedback Analyzer Deployment..."

# Kill any hanging processes
echo "🔄 Cleaning up processes..."
pkill -f create-cloudflare 2>/dev/null || true
killall node 2>/dev/null || true

# Navigate to project directory
cd "$(dirname "$0")"

echo "📦 Installing dependencies..."
npm install

echo "🔐 Logging into Cloudflare..."
echo "This will open your browser for authentication..."
npx wrangler login

echo "🗄️ Creating D1 database..."
echo "Please copy the database_id from the output below:"
npx wrangler d1 create feedback-db

echo ""
echo "⚠️  IMPORTANT: Copy the database_id from above and update wrangler.toml"
echo "Replace 'UPDATE_THIS_AFTER_CREATING_DATABASE' with your actual database_id"
echo ""
read -p "Press Enter after updating wrangler.toml with the database_id..."

echo "🏗️ Setting up database schema..."
npx wrangler d1 execute feedback-db --file=schema.sql

echo "🧪 Testing locally (optional - press Ctrl+C to stop)..."
read -p "Do you want to test locally first? (y/n): " test_local

if [ "$test_local" = "y" ]; then
    echo "Starting local development server..."
    echo "Visit http://localhost:8787 to test"
    echo "Press Ctrl+C when ready to deploy"
    npx wrangler dev
fi

echo "🚀 Deploying to production..."
npx wrangler deploy

echo ""
echo "✅ Deployment complete!"
echo "Your app should be available at: https://feedback-analyzer.your-subdomain.workers.dev"
echo ""
echo "📋 For your assignment submission:"
echo "1. Demo URL: Use the workers.dev URL shown above"
echo "2. GitHub: Push this code to a GitHub repository"
echo "3. Screenshot: Take a screenshot of your Cloudflare Workers dashboard"
echo "4. Friction Log: Document any issues you encountered"