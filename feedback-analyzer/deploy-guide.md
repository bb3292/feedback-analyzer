# Quick Deploy Guide 🚀

## Step-by-Step Deployment

### 1. Kill any hanging processes
```bash
pkill -f create-cloudflare
```

### 2. Install dependencies
```bash
cd feedback-analyzer
npm install wrangler
```

### 3. Login to Cloudflare
```bash
npx wrangler login
```
This will open your browser to authenticate.

### 4. Create D1 Database
```bash
npx wrangler d1 create feedback-db
```

**Important**: Copy the `database_id` from the output and paste it into `wrangler.toml` replacing `UPDATE_THIS_AFTER_CREATING_DATABASE`

### 5. Set up database schema
```bash
npx wrangler d1 execute feedback-db --file=schema.sql
```

### 6. Test locally (optional)
```bash
npx wrangler dev
```
Visit http://localhost:8787 to test

### 7. Deploy to production
```bash
npx wrangler deploy
```

### 8. Get your live URL
After deployment, you'll get a URL like: `feedback-analyzer.your-subdomain.workers.dev`

## What You'll Have

✅ **Live Dashboard**: Visual feedback analysis with charts  
✅ **AI-Powered**: Sentiment analysis using Workers AI  
✅ **Database**: Structured storage with D1  
✅ **Sample Data**: Pre-loaded examples to demonstrate functionality  

## For Your Assignment Submission

1. **Demo URL**: Use the workers.dev URL from step 8
2. **GitHub Repo**: Push this code to GitHub
3. **Architecture Screenshot**: Take screenshot of Workers dashboard showing bindings
4. **Friction Log**: Document any issues you encountered during setup

## Troubleshooting

- **Database ID Error**: Make sure you updated `wrangler.toml` with the correct database_id
- **Authentication Issues**: Run `npx wrangler logout` then `npx wrangler login` again
- **Deployment Fails**: Check that all files are saved and database is set up correctly