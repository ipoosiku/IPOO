# IPOO Supabase Migration Guide

## Step 1: Create Supabase Project

1. Go to https://supabase.com
2. Sign up or log in
3. Click "New Project"
4. Fill in:
   - **Project Name:** ipoo
   - **Database Password:** (create strong password)
   - **Region:** (choose closest to your users)
5. Click "Create new project" and wait for it to provision

## Step 2: Get Connection Details

After project is created:
1. Go to **Settings → Database**
2. Copy these values:
   - **Host:** (looks like: db.xxxxx.supabase.co)
   - **Port:** 5432
   - **Database:** postgres
   - **User:** postgres
   - **Password:** (the password you set)
   - **Connection String:** (URI format)

## Step 3: Update Backend Configuration

Update `backend/.env`:

```env
# Database - Supabase PostgreSQL
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=your_supabase_password
DB_SSL=true

# Add connection string (optional alternative)
DATABASE_URL=postgresql://postgres:password@db.xxxxx.supabase.co:5432/postgres?sslmode=require
```

## Step 4: Install PostgreSQL Driver

```bash
cd backend
npm install pg
npm uninstall sqlite3
```

## Step 5: Update Database Configuration

Update `backend/src/config/database.js`:

```javascript
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: 'postgres',
    ssl: process.env.DB_SSL === 'true',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false,
    sync: { alter: process.env.NODE_ENV !== 'production' },
  }
);

module.exports = sequelize;
```

## Step 6: Deploy Backend to Supabase

### Option A: Using Supabase Edge Functions (Serverless)

1. Install Supabase CLI:
```bash
npm install -g supabase
```

2. Login to Supabase:
```bash
supabase login
```

3. Link your project:
```bash
supabase link --project-ref your_project_ref
```

4. Deploy functions - OR go to Supabase dashboard → Edge Functions → Create function

### Option B: Deploy Express to Traditional Hosting

Use any Node.js hosting:
- **Vercel** (recommended for Node.js)
- **Heroku** (still good option)
- **Render**
- **Fly.io**
- **DigitalOcean**

## Step 7: Update Frontend API URL

Update `frontend/js/api.js`:

```javascript
constructor() {
  const isProduction = window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost';
  
  if (isProduction) {
    this.baseURL = 'https://your-backend-domain.com/api/v1'; // Your deployed backend
  } else {
    this.baseURL = 'http://127.0.0.1:3000/api/v1'; // Local development
  }
  
  this.token = null;
}
```

## Step 8: Test Locally First

Before deploying, test with Supabase database locally:

```bash
# Update .env with Supabase credentials
# Start backend
cd backend
npm start

# In another terminal, start frontend
cd frontend
npx http-server -p 8080 -c-1

# Test at http://127.0.0.1:8080
```

## Step 9: Deploy Backend

Choose your preferred hosting and deploy the `backend` folder.

### For Vercel:
```bash
npm install -g vercel
cd backend
vercel deploy
```

### For Render:
1. Push code to GitHub
2. Go to https://render.com
3. New → Web Service
4. Connect GitHub repo
5. Set start command: `npm start`
6. Add environment variables from .env
7. Deploy

### For Fly.io:
```bash
npm install -g flyctl
cd backend
fly launch
fly deploy
```

## Step 10: Update Frontend with Production URL

After backend is deployed:

```javascript
// frontend/js/api.js
constructor() {
  const isProduction = window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost';
  
  if (isProduction) {
    this.baseURL = 'https://your-deployed-backend.com/api/v1';
  } else {
    this.baseURL = 'http://127.0.0.1:3000/api/v1';
  }
  
  this.token = null;
}
```

## Step 11: Update Firebase Frontend

Redeploy to Firebase with updated API URL:

```bash
cd frontend
firebase deploy
```

## Verifying Supabase Connection

1. Go to Supabase Dashboard
2. Click on your project
3. Go to **SQL Editor** or **Database** → **Tables**
4. You should see your tables created:
   - users
   - otp_codes
   - products
   - categories
   - orders
   - etc.

## Troubleshooting

**Connection refused:**
- Check IP whitelist in Supabase Settings
- Add your IP or allow all (0.0.0.0/0) for testing

**SSL errors:**
- Make sure `ssl: true` is set in database config
- Use `rejectUnauthorized: false` for self-signed certs

**Tables not creating:**
- Check `sync: { alter: true }` is set
- Run migrations manually if needed

**Performance issues:**
- Check Supabase project size/tier
- Add indexes for frequently queried columns
- Consider caching with Redis

## Supabase Benefits Over Railway

✅ Better for production databases (managed PostgreSQL)
✅ Real-time capabilities built-in
✅ Built-in authentication system (optional to use)
✅ Storage for images/files
✅ Edge functions for serverless
✅ Better for scale
✅ Generous free tier

## Next Steps

1. Create Supabase project
2. Get connection details
3. Update backend/.env
4. Test locally with Supabase database
5. Deploy backend to your chosen host
6. Update frontend API URL
7. Redeploy frontend to Firebase
8. Test end-to-end in production

