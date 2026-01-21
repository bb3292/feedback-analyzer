# 🚀 Manual Deployment Guide

Since there's a terminal process issue, please follow these steps in a **NEW TERMINAL WINDOW**:

## Step 1: Open New Terminal
1. Open a completely new terminal window/tab
2. Navigate to your project:
   ```bash
   cd /Users/bhavanabafna/Downloads/cloudflare/feedback-analyzer
   ```

## Step 2: Install Dependencies
```bash
npm install
```

## Step 3: Login to Cloudflare
```bash
npx wrangler login
```
- This will open your browser
- Login with your Cloudflare account
- Authorize the CLI

## Step 4: Create D1 Database
```bash
npx wrangler d1 create feedback-db
```

**IMPORTANT**: Copy the `database_id` from the output and update `wrangler.toml`:
- Replace `UPDATE_THIS_AFTER_CREATING_DATABASE` with your actual database ID

## Step 5: Set Up Database Schema
```bash
npx wrangler d1 execute feedback-db --file=schema.sql
```

## Step 6: Test Locally (Optional)
```bash
npx wrangler dev
```
- Visit http://localhost:8787
- Test the dashboard
- Press Ctrl+C to stop

## Step 7: Deploy to Production
```bash
npx wrangler deploy
```

## Step 8: Get Your Live URL
After deployment, you'll get a URL like:
`https://feedback-analyzer.your-subdomain.workers.dev`

## 📋 For Assignment Submission

1. **Demo URL**: Your workers.dev URL from step 8
2. **GitHub Repository**: Push this code to GitHub
3. **Architecture Screenshot**: 
   - Go to Cloudflare Dashboard → Workers & Pages
   - Click on your feedback-analyzer worker
   - Take screenshot of the Settings → Bindings page
4. **Friction Log**: Document any setup issues you encountered

## 🎯 What You'll Have

✅ **Live Dashboard**: Sentiment analysis with interactive charts  
✅ **AI-Powered**: Workers AI sentiment detection  
✅ **Database**: D1 for structured feedback storage  
✅ **Sample Data**: Pre-loaded examples for demonstration  

## 🔧 Troubleshooting

- **"wrangler: command not found"**: Run `npm install` first
- **Database ID error**: Make sure you updated wrangler.toml correctly
- **Authentication issues**: Run `npx wrangler logout` then login again
- **Deployment fails**: Check all files are saved and database is set up

## 📊 Testing Your App

Once deployed, your app will:
1. Load sample feedback data automatically
2. Show sentiment analysis charts
3. Display priority distribution
4. Allow adding new feedback for real-time analysis

Perfect for demonstrating PM insights and technical execution!