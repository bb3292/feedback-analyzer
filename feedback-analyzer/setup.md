# Setup Instructions

Since there's a process interference, please run these commands manually in your terminal:

## 1. First, kill any hanging processes:
```bash
pkill -f create-cloudflare
killall node
```

## 2. Navigate to the project directory:
```bash
cd feedback-analyzer
```

## 3. Install wrangler:
```bash
npm install wrangler
```

## 4. Login to Cloudflare:
```bash
npx wrangler login
```

## 5. Create D1 database:
```bash
npx wrangler d1 create feedback-db
```

## 6. Copy the database ID from the output and update wrangler.toml

## 7. Set up the database schema:
```bash
npx wrangler d1 execute feedback-db --file=schema.sql
```

## 8. Test locally:
```bash
npx wrangler dev
```

## 9. Deploy:
```bash
npx wrangler deploy
```

The app should then be available at your-project.your-subdomain.workers.dev