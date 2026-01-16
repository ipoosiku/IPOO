# 🚀 Deployment Guide - IPOO Application

## Overview

This guide covers deploying the IPOO application to production environments including local, cloud, and containerized deployments.

---

## 📋 Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors
- [ ] Environment variables configured
- [ ] Database migrations completed
- [ ] API documentation updated
- [ ] SSL certificates ready
- [ ] Monitoring configured
- [ ] Backup system in place

---

## 🏠 Local Production Deployment

### 1. Build Frontend for Production

```bash
cd frontend

# Install dependencies
npm install --legacy-peer-deps

# Build optimized production bundle
npm run build

# Or with Expo:
eas build --platform web
```

### 2. Prepare Backend for Production

```bash
cd backend

# Install production dependencies only
npm install --legacy-peer-deps --production

# Run database migrations
npm run migrate

# Seed initial data (if needed)
npm run seed
```

### 3. Start Services

```bash
# Frontend (serve built files)
cd frontend
serve -s build -l 8080

# OR use production HTTP server
http-server -p 8080 -c-1 --gzip

# Backend (in separate terminal)
cd backend
NODE_ENV=production npm start
```

### 4. Environment Configuration

Create `.env` files for production:

**frontend/.env.production**
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENVIRONMENT=production
REACT_APP_LOG_LEVEL=error
```

**backend/.env.production**
```
NODE_ENV=production
PORT=5000
DATABASE_URL=sqlite://./data/ipoo.db
JWT_SECRET=your-super-secret-key-change-this
JWT_EXPIRY=1h
LOG_LEVEL=warn
CORS_ORIGIN=http://localhost:8080
```

---

## ☁️ Cloud Deployment Options

### Option 1: Heroku Deployment

#### Frontend (Heroku)
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create ipoo-frontend

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

#### Backend (Heroku)
```bash
# Create app
heroku create ipoo-backend

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your-secret-key
heroku config:set DATABASE_URL=postgresql://...

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Option 2: AWS Deployment

#### EC2 Instance Setup
```bash
# Connect to EC2
ssh -i key.pem ubuntu@your-instance-ip

# Install Node.js
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 for process management
npm install -g pm2

# Clone repository
git clone <your-repo-url>
cd IPOO_Complete

# Install dependencies
cd frontend && npm install --legacy-peer-deps && npm run build
cd ../backend && npm install --legacy-peer-deps
```

#### Start Services with PM2
```bash
# Create ecosystem.config.js
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [
    {
      name: 'ipoo-frontend',
      script: 'http-server',
      args: '-p 8080 -c-1 frontend/build',
      env: {
        NODE_ENV: 'production'
      }
    },
    {
      name: 'ipoo-backend',
      script: 'backend/server.js',
      env: {
        NODE_ENV: 'production',
        PORT: 5000
      }
    }
  ]
};
EOF

# Start all services
pm2 start ecosystem.config.js

# Monitor
pm2 monit
```

### Option 3: Google Cloud Run

```bash
# Create Dockerfile
cat > Dockerfile << EOF
FROM node:18-alpine

WORKDIR /app

# Frontend
COPY frontend /app/frontend
WORKDIR /app/frontend
RUN npm install --legacy-peer-deps
RUN npm run build

# Backend
WORKDIR /app
COPY backend /app/backend
WORKDIR /app/backend
RUN npm install --legacy-peer-deps

EXPOSE 8080 5000

CMD ["sh", "-c", "npm start --prefix ../backend & http-server -p 8080 -c-1 ../frontend/build"]
EOF

# Deploy
gcloud run deploy ipoo-app --source .
```

### Option 4: Azure App Service

```bash
# Create resource group
az group create --name ipoo-rg --location eastus

# Create App Service Plan
az appservice plan create \
  --name ipoo-plan \
  --resource-group ipoo-rg \
  --sku B1 --is-linux

# Create Web App
az webapp create \
  --resource-group ipoo-rg \
  --plan ipoo-plan \
  --name ipoo-app \
  --runtime "node|18-lts"

# Deploy
az webapp deployment source config-zip \
  --resource-group ipoo-rg \
  --name ipoo-app \
  --src deployment.zip
```

---

## 🐳 Docker Deployment

### Dockerfile
```dockerfile
FROM node:18-alpine AS base
WORKDIR /app

# Frontend build stage
FROM base AS frontend-build
COPY frontend/package*.json ./frontend/
WORKDIR /app/frontend
RUN npm install --legacy-peer-deps
COPY frontend . 
RUN npm run build

# Backend build stage
FROM base AS backend-build
COPY backend/package*.json ./
RUN npm install --legacy-peer-deps

# Final production stage
FROM node:18-alpine
WORKDIR /app

# Copy backend
COPY --from=backend-build /app/node_modules ./node_modules
COPY backend ./backend

# Copy frontend build
COPY --from=frontend-build /app/frontend/build ./public

EXPOSE 5000 8080

ENV NODE_ENV=production

CMD ["node", "backend/server.js"]
```

### Docker Compose
```yaml
version: '3.8'

services:
  frontend:
    image: ipoo-frontend:latest
    ports:
      - "8080:8080"
    environment:
      - REACT_APP_API_URL=http://backend:5000/api
    depends_on:
      - backend

  backend:
    image: ipoo-backend:latest
    ports:
      - "5000:5000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=sqlite://./data/ipoo.db
      - JWT_SECRET=${JWT_SECRET}
    volumes:
      - ./data:/app/data
    depends_on:
      - db

  db:
    image: sqlite:latest
    volumes:
      - ./database:/data
```

### Build and Run with Docker
```bash
# Build image
docker build -t ipoo-app:latest .

# Run container
docker run -p 8080:8080 -p 5000:5000 \
  -e NODE_ENV=production \
  -e JWT_SECRET=your-secret \
  ipoo-app:latest

# Or with Docker Compose
docker-compose up -d
```

---

## 🔒 Security Hardening

### Frontend Security
```javascript
// Content Security Policy
meta: {
  httpEquiv: 'Content-Security-Policy',
  content: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'"
}

// Remove sensitive headers
delete headers['X-Powered-By'];
```

### Backend Security
```javascript
// Rate limiting
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use(limiter);

// Helmet for security headers
const helmet = require('helmet');
app.use(helmet());

// CORS
const cors = require('cors');
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));

// Input validation
const { body, validationResult } = require('express-validator');
```

---

## 📊 Monitoring & Logging

### PM2 Monitoring
```bash
# Install PM2+ monitoring
pm2 install pm2-auto-pull

# Monitor in real-time
pm2 monit

# View logs
pm2 logs

# Save startup configuration
pm2 startup
pm2 save
```

### Application Logging
```javascript
// Backend logging
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

// Use logger
logger.info('Server started on port 5000');
logger.error('Database connection failed');
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow
```yaml
name: Deploy IPOO

on:
  push:
    branches: [main, production]

jobs:
  test-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: |
          cd frontend && npm install --legacy-peer-deps
          cd ../backend && npm install --legacy-peer-deps
      
      - name: Run tests
        run: |
          cd frontend && npm test -- --coverage
          cd ../backend && npm test
      
      - name: Build frontend
        run: cd frontend && npm run build
      
      - name: Deploy to production
        run: |
          # Your deployment script here
          ./deploy.sh
```

---

## 🧪 Post-Deployment Testing

### Health Check
```bash
# Check frontend
curl http://localhost:8080

# Check backend
curl http://localhost:5000/api/health

# Check database
curl http://localhost:5000/api/db/status
```

### Performance Testing
```bash
# Using Apache Bench
ab -n 1000 -c 10 http://localhost:8080/

# Using wrk
wrk -t12 -c400 -d30s http://localhost:5000/api/products
```

### Load Testing
```bash
# Using Artillery
artillery run load-test.yml

# Using k6
k6 run load-test.js
```

---

## 📈 Scaling Strategies

### Horizontal Scaling (Multiple Instances)
```bash
# Use load balancer (Nginx)
upstream backend {
  server 127.0.0.1:5000;
  server 127.0.0.1:5001;
  server 127.0.0.1:5002;
}

server {
  listen 80;
  location / {
    proxy_pass http://backend;
  }
}
```

### Vertical Scaling
- Increase server CPU/RAM
- Optimize database queries
- Enable caching (Redis)
- Use CDN for static files

---

## 🔧 Troubleshooting Deployment

### Issue: Application crashes on startup
```bash
# Check logs
pm2 logs ipoo-app

# Restart with trace
pm2 start app.js --trace

# Check for memory leaks
node --inspect app.js
```

### Issue: High memory usage
```bash
# Monitor memory
pm2 monit

# Enable garbage collection logging
node --trace-gc app.js

# Restart on memory threshold
pm2 start app.js --max-memory-restart 500M
```

### Issue: Database connection failures
```bash
# Test database connectivity
npm run db:test

# Check connection string
echo $DATABASE_URL

# Reset database
npm run db:reset
npm run db:seed
```

---

## ✅ Deployment Checklist

**Before Deployment:**
- [ ] All tests passing
- [ ] Dependencies updated and locked
- [ ] Environment variables set
- [ ] Database migrations ready
- [ ] SSL certificates obtained
- [ ] Domain configured
- [ ] Backup system ready
- [ ] Monitoring tools set up
- [ ] Team notified of deployment window

**During Deployment:**
- [ ] Application builds successfully
- [ ] Services start without errors
- [ ] Health checks pass
- [ ] Database migrations execute
- [ ] No console errors

**After Deployment:**
- [ ] Application accessible
- [ ] All features working
- [ ] API endpoints responding
- [ ] Performance metrics normal
- [ ] Monitoring alerts active
- [ ] Team notified of success

---

## 📞 Deployment Support

| Issue | Solution |
|-------|----------|
| Port already in use | `lsof -i :5000` then kill process |
| Dependencies conflict | `npm ci --legacy-peer-deps` |
| Database locked | `npm run db:reset && npm run db:seed` |
| Memory leak | Check logs, restart service |
| Slow response time | Enable caching, optimize queries |

---

**Deployment Guide Complete! 🎉**

For questions, check: `backend/README.md` or `frontend/README.md`
