# 🚀 IPOO Customer Frontend Portal - Launch Prompt

## Master Command Guide

### **Quick Start** ⚡
```bash
cd frontend && npm install && npm start
```

---

## 📱 Complete Frontend Portal Startup Options

### **Option 1: Web Browser (Recommended for Desktop Testing)**
```bash
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
npm install
npm run web
```
**Access at:** `http://localhost:19006` or `http://localhost:3000`

### **Option 2: Android Device/Emulator**
```bash
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
npm install
npm run android
```

### **Option 3: iOS Device/Simulator**
```bash
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
npm install
npm run ios
```

### **Option 4: Universal Expo Start (Interactive)**
```bash
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
npm install
npm start
```
Then press:
- **`w`** for Web
- **`a`** for Android
- **`i`** for iOS

---

## 🔧 Complete Setup from Scratch

### **Windows PowerShell Instructions:**
```powershell
# 1. Navigate to frontend directory
cd c:\Users\admin\Downloads\IPOO_Complete\frontend

# 2. Clear any existing node modules (optional but recommended)
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

# 3. Install dependencies
npm install

# 4. Verify Expo is ready
npx expo --version

# 5. Start the development server
npm start
```

### **Windows Command Prompt Instructions:**
```batch
@echo off
REM Navigate to frontend
cd c:\Users\admin\Downloads\IPOO_Complete\frontend

REM Install dependencies
npm install

REM Start the portal
npm start
```

Or use the included batch file:
```bash
cd frontend
./start-expo.bat
```

---

## 📋 What Gets Loaded

When you start the frontend portal, you'll have access to:

### **Features Included:**
✅ **Mobile-First Design** - Optimized for phones & tablets  
✅ **B2B Marketplace Interface** - Product browsing & ordering  
✅ **User Authentication** - Secure login system  
✅ **Shopping Cart** - Full cart management  
✅ **Order Management** - Track and manage orders  
✅ **Product Catalog** - Browse products by category  
✅ **Navigation** - Bottom tab navigation system  
✅ **Image Picker** - Upload product images  
✅ **Location Services** - Geolocation features  
✅ **Async Storage** - Local data persistence  
✅ **Real-time API Connection** - Backend integration ready  

### **Available Routes:**
- `/` - Home/Dashboard
- `/products` - Product Listing
- `/cart` - Shopping Cart
- `/orders` - Order History
- `/account` - User Account
- `/profile` - User Profile

---

## 🌐 Default Port Information

| Platform | Default URL | Port |
|----------|------------|------|
| Web | http://localhost:19006 | 19006 |
| Web (Alt) | http://localhost:3000 | 3000 |
| Android | Expo Go App | N/A |
| iOS | Expo Go App | N/A |

---

## 🔗 Backend Connection

The frontend is configured to connect to the backend API. Ensure the backend is running:

```bash
# In a separate terminal
cd backend
npm install
npm start
```

**Backend typically runs on:** `http://localhost:5000` or `http://localhost:3001`

---

## ✨ Advanced Commands

### **Full Development Workflow:**
```bash
# Terminal 1: Start Backend
cd backend && npm start

# Terminal 2: Start Frontend
cd frontend && npm start
```

### **Run Tests:**
```bash
cd frontend && npm test
```

### **Code Linting:**
```bash
cd frontend && npm run lint
```

### **Code Formatting:**
```bash
cd frontend && npm run format
```

### **Clean Build (Reset Everything):**
```bash
cd frontend
npm run clean 2>/dev/null || Remove-Item -Recurse -Force node_modules .expo .expo-shared
npm install
npm start
```

---

## 🐛 Troubleshooting

### **Port Already in Use:**
```bash
# Kill the process using port 19006
netstat -ano | findstr :19006
taskkill /PID <PID> /F
```

### **Dependencies Issues:**
```bash
npm cache clean --force
Remove-Item -Recurse -Force node_modules package-lock.json
npm install
```

### **Expo Issues:**
```bash
npm install -g expo-cli@latest
expo doctor
```

### **Clear .expo Cache:**
```bash
Remove-Item -Recurse -Force .expo .expo-shared
npm start
```

---

## 📊 Project Structure

```
frontend/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # Application screens
│   ├── services/         # API services & backend calls
│   ├── context/          # React Context (state management)
│   ├── theme/            # Design system & colors
│   ├── utils/            # Helper functions
│   └── data/             # Static data & constants
├── assets/               # Images, fonts, static files
├── App.js                # Main app entry point
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

---

## 🎯 Next Steps After Launch

1. **Verify Backend is Running** - Check http://localhost:5000/api/health
2. **Login** - Use your registered credentials
3. **Browse Products** - Explore the product catalog
4. **Add to Cart** - Test cart functionality
5. **Place Order** - Complete the checkout flow
6. **View Orders** - Check your order history

---

## 📞 Support Commands

```bash
# Check Expo status
expo doctor

# View Expo logs
expo start --verbose

# Clear all caches
npm cache clean --force && expo cache clear

# Install Expo CLI globally
npm install -g expo-cli

# Generate production build
eas build --platform web
```

---

## 🚀 Production Deployment

For production deployment:
```bash
# Build for web
npm run build

# Build for native (requires EAS account)
eas build --platform android
eas build --platform ios
```

---

**Last Updated:** January 16, 2026  
**App Version:** 1.0.0  
**Framework:** React Native + Expo  
**Package Manager:** npm

---

## ⚡ One-Line Power Commands

```bash
# Everything at once (requires npm installed globally)
cd c:\Users\admin\Downloads\IPOO_Complete\frontend && npm i && npm start
```

```powershell
# PowerShell version
cd 'c:\Users\admin\Downloads\IPOO_Complete\frontend'; npm i; npm start
```

```batch
:: Batch file version
@echo off
cd c:\Users\admin\Downloads\IPOO_Complete\frontend
call npm install
call npm start
```

---

**🎉 You're ready to launch the IPOO Customer Frontend Portal!**
