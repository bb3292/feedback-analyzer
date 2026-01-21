#!/bin/bash

# Enhanced SignalFlow Deployment Script
# Deploys the comprehensive PM feedback intelligence platform

echo "🚀 Starting SignalFlow Enhanced Deployment..."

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
npx wrangler d1 create signalflow-db

echo ""
echo "⚠️  IMPORTANT: Copy the database_id from above and update wrangler.toml"
echo "Replace 'UPDATE_THIS_AFTER_CREATING_DATABASE' with your actual database_id"
echo ""
read -p "Press Enter after updating wrangler.toml with the database_id..."

echo "🏗️ Setting up enhanced database schema..."
npx wrangler d1 execute signalflow-db --file=enhanced-schema.sql

echo "📊 Loading enhanced mock data..."
npx wrangler d1 execute signalflow-db --file=generate-mock-data.sql

echo "🧪 Testing locally (optional - press Ctrl+C to stop)..."
read -p "Do you want to test locally first? (y/n): " test_local

if [ "$test_local" = "y" ]; then
    echo "Starting local development server..."
    echo "Visit http://localhost:8787 to test the enhanced SignalFlow dashboard"
    echo "Press Ctrl+C when ready to deploy"
    npx wrangler dev
fi

echo "🚀 Deploying SignalFlow to production..."
npx wrangler deploy

echo ""
echo "✅ SignalFlow Enhanced Deployment Complete!"
echo ""
echo "🎯 Your SignalFlow dashboard is now available at:"
echo "   https://feedback-analyzer.your-subdomain.workers.dev"
echo ""
echo "🌟 Enhanced Features Deployed:"
echo "   ✓ Workers AI integration for sentiment analysis"
echo "   ✓ Theme detection and priority scoring"
echo "   ✓ Value analysis (enterprise vs standard users)"
echo "   ✓ Daily aggregates and trend analysis"
echo "   ✓ Morning report with AI insights"
echo "   ✓ Enhanced filtering and drill-down capabilities"
echo "   ✓ Priority-based dashboard with urgency analysis"
echo "   ✓ 100+ realistic feedback entries with AI-derived fields"
echo ""
echo "📋 For your Cloudflare PM internship submission:"
echo "1. 🌐 Demo URL: Use the workers.dev URL shown above"
echo "2. 📁 GitHub: Push this enhanced code to a GitHub repository"
echo "3. 📸 Screenshot: Take screenshots of the dashboard showing:"
echo "   - Main overview with 6 statistics cards"
echo "   - Theme analysis with drill-down capabilities"
echo "   - Priority dashboard with filtering"
echo "   - Workers AI analysis of new feedback"
echo "4. 🏗️ Architecture: Document the use of:"
echo "   - Cloudflare Workers (main application)"
echo "   - Workers AI (sentiment analysis & theme detection)"
echo "   - D1 Database (structured storage with aggregates)"
echo "   - Enhanced analytics and reporting"
echo "5. 📝 Friction Log: Document any setup challenges"
echo ""
echo "🎉 SignalFlow is now ready for your PM internship presentation!"