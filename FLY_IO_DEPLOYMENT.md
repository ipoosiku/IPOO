# Deploy IPOO Backend to Fly.io

## Step 1: Create Supabase Project (If Not Done)

1. Go to https://supabase.com
2. Sign up or log in
3. Create a new project:
   - **Project Name:** ipoo
   - **Password:** Create strong password
   - **Region:** Choose closest to Kenya (EU or US)
4. Wait for project to be provisioned

## Step 2: Get Supabase Connection Details

After project is created:
1. Go to **Settings → Database**
2. Copy these values:
   ```
   Host: db.xxxxx.supabase.co
   Port: 5432
   Database: postgres
   User: postgres
   Password: (your password)
   ```
3. Also get the connection string:
   ```
   postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres?sslmode=require
   ```

## Step 3: Install Fly CLI

### Windows:
```powershell
iwr https://fly.io/install.ps1 -useb | iex
```

### Mac/Linux:
```bash
curl -L https://fly.io/install.sh | sh
```

Or use npm:
```bash
npm install -g flyctl
```

## Step 4: Sign Up for Fly.io

```bash
flyctl auth signup
```

This will:
- Open browser to Fly.io
- Create free account
- Set up authentication locally

## Step 5: Update Backend Database Config

Update `backend/.env`:

```env
NODE_ENV=production
PORT=3000
API_VERSION=v1

# Database - Supabase PostgreSQL
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your_supabase_password
DB_SSL=true

# Or use connection string
DATABASE_URL=postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres?sslmode=require

# CORS
CORS_ORIGIN=http://127.0.0.1:8080,https://ipoo-6e52f.web.app

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=30d
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRES_IN=90d

# SMS
AFRICAS_TALKING_API_KEY=atsk_f0bb40dc8866a562360acb12f7ba59a463e19e04f9d89ef24b80db695f0f71df3e221155
```

## Step 6: Test Backend Locally with Supabase

```bash
cd backend
npm start
```

Should see:
```
✅ Model associations configured
✅ Database connected
✅ Database synchronized
✅ Server running on http://localhost:3000
```

## Step 7: Deploy to Fly.io

```bash
# From the backend directory
cd c:\Users\admin\Downloads\IPOO_Complete\backend

# Launch app on Fly.io
flyctl launch

# When prompted:
# App name: ipoo-api (or your choice)
# Region: arn (Amsterdam, closest to Kenya)
# Database: No (use Supabase instead)
```

## Step 8: Set Environment Variables

```bash
flyctl secrets set NODE_ENV=production
flyctl secrets set PORT=3000
flyctl secrets set API_VERSION=v1
flyctl secrets set DB_HOST=db.xxxxx.supabase.co
flyctl secrets set DB_PORT=5432
flyctl secrets set DB_NAME=postgres
flyctl secrets set DB_USER=postgres
flyctl secrets set DB_PASSWORD=your_supabase_password
flyctl secrets set DB_SSL=true
flyctl secrets set CORS_ORIGIN="http://127.0.0.1:8080,https://ipoo-6e52f.web.app"
flyctl secrets set JWT_SECRET=your-super-secret-jwt-key
flyctl secrets set JWT_EXPIRES_IN=30d
flyctl secrets set JWT_REFRESH_SECRET=your-refresh-secret
flyctl secrets set JWT_REFRESH_EXPIRES_IN=90d
flyctl secrets set AFRICAS_TALKING_API_KEY=atsk_f0bb40dc8866a562360acb12f7ba59a463e19e04f9d89ef24b80db695f0f71df3e221155
```

## Step 9: Deploy

```bash
flyctl deploy
```

This will:
- Build your Docker image
- Push to Fly.io
- Deploy and start your app
- Give you a production URL

## Step 10: Get Your Production URL

After deployment completes:

```bash
flyctl info
```

You'll see something like:
```
App Name     ipoo-api
Status       Running
Latest Deploy   1 hour ago
Hostname    ipoo-api.fly.dev
```

Your backend URL: `https://ipoo-api.fly.dev`

## Step 11: Update Frontend

Update `frontend/js/api.js`:

```javascript
class APIService {
  constructor() {
    const isProduction = window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost';
    
    if (isProduction) {
      this.baseURL = 'https://ipoo-api.fly.dev/api/v1'; // Your Fly.io URL
    } else {
      this.baseURL = 'http://127.0.0.1:3000/api/v1'; // Local development
    }
    
    this.token = null;
  }
  // ... rest of code
}
```

## Step 12: Redeploy Firebase Frontend

```bash
cd frontend
firebase deploy
```

## Step 13: Test Production

1. Open https://ipoo-6e52f.web.app
2. Test registration with valid Kenyan phone
3. Monitor logs: `flyctl logs`

## Monitoring & Debugging

### View Logs
```bash
flyctl logs
```

### SSH into App
```bash
flyctl ssh console
```

### View Secrets
```bash
flyctl secrets list
```

### Update Secrets
```bash
flyctl secrets set DB_HOST=new-value
```

### Redeploy After Code Changes
```bash
git push origin main
flyctl deploy
```

## Costs

✅ **Completely FREE**
- App hosting: FREE (generous tier)
- Database: FREE (Supabase 500MB PostgreSQL)
- Bandwidth: FREE (3GB/month included)

## Troubleshooting

### Build Fails
- Check `flyctl logs`
- Ensure `package.json` is correct
- Verify npm start works locally

### Database Connection Error
- Check Supabase credentials in secrets
- Verify IP whitelist (if needed) in Supabase
- Test locally first

### Cold Start Slow
- Normal for free tier
- ~2-5 sec first request
- Subsequent requests fast

## Next Steps After Deployment

1. ✅ Backend deployed and running
2. ✅ Frontend updated with production URL
3. ✅ Firebase frontend redeployed
4. Test complete auth flow in production
5. Monitor performance and logs

## Support

If deployment fails:
1. Check logs: `flyctl logs`
2. Test locally first
3. Verify all environment variables set
4. Check Supabase connection
5. Check GitHub repo is accessible

**You're done! Your backend is now on Fly.io! 🚀**

