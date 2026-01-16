# Deploy Backend to Railway (FREE)

## Step 1: Create Railway Account
1. Go to https://railway.app
2. Sign up with GitHub or email
3. Link your GitHub account

## Step 2: Connect GitHub Repository
1. In Railway dashboard, click "New Project"
2. Select "Deploy from GitHub"
3. Authorize Railway to access your repos
4. Select your repository

## Step 3: Deploy Backend
1. Create `Procfile` in backend folder with:
```
web: node server.js
```

2. Create `railway.json`:
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "nixpacks"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "on_failure",
    "restartPolicyMaxRetries": 5
  }
}
```

3. Push to GitHub:
```bash
git add .
git commit -m "Add Railway deployment config"
git push
```

4. Railway auto-deploys! Check the logs
5. Copy the deployed URL (looks like: `https://ipoo-backend-prod.up.railway.app`)

## Step 4: Update Frontend API URL
In `frontend/js/api.js`, change:
```javascript
const BASE_URL = 'https://ipoo-backend-prod.up.railway.app/api/v1';
```

## Step 5: Redeploy Frontend
```bash
firebase deploy
```

Done! Your app will be fully connected. ✅
