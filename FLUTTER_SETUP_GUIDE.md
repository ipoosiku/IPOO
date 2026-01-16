# 🚀 Flutter Development Setup Guide - IPOO Mobile App

## Prerequisites & Installation

### 1. Install Flutter SDK
```bash
# Download Flutter from: https://flutter.dev/docs/get-started/install/windows

# Add Flutter to PATH:
# C:\src\flutter\bin (or wherever you install Flutter)

# Verify installation
flutter --version
dart --version
```

### 2. Install Android Studio
```bash
# Download: https://developer.android.com/studio
# Install Android SDK (API 21+)
# Install Android Virtual Device (AVD) emulator

# After installation:
flutter doctor
```

### 3. Install XCode (macOS only)
```bash
# For iOS development on Mac:
xcode-select --install
sudo xcode-select --switch /Applications/Xcode.app/Contents/Developer
```

### 4. Create New Flutter Project

```bash
# Navigate to project directory
cd c:\Users\admin\Downloads\IPOO_Complete

# Create Flutter app
flutter create ipoo_mobile

# Navigate to project
cd ipoo_mobile

# Get dependencies
flutter pub get
```

---

## Project Structure

```
ipoo_mobile/
├── lib/
│   ├── main.dart                          # App entry point
│   ├── config/
│   │   ├── theme.dart                     # App theme & colors
│   │   ├── routes.dart                    # Navigation routes
│   │   └── constants.dart                 # API endpoints, constants
│   ├── models/
│   │   ├── user_model.dart
│   │   ├── product_model.dart
│   │   ├── order_model.dart
│   │   ├── cart_model.dart
│   │   ├── loyalty_model.dart
│   │   └── notification_model.dart
│   ├── providers/                         # GetX Controllers
│   │   ├── auth_provider.dart
│   │   ├── product_provider.dart
│   │   ├── cart_provider.dart
│   │   ├── order_provider.dart
│   │   ├── loyalty_provider.dart
│   │   ├── notification_provider.dart
│   │   └── user_provider.dart
│   ├── repositories/                      # Data access layer
│   │   ├── auth_repository.dart
│   │   ├── product_repository.dart
│   │   ├── cart_repository.dart
│   │   ├── order_repository.dart
│   │   ├── loyalty_repository.dart
│   │   └── user_repository.dart
│   ├── services/
│   │   ├── api_service.dart               # HTTP client + interceptors
│   │   ├── storage_service.dart           # Local storage
│   │   ├── notification_service.dart      # FCM + local notifications
│   │   └── analytics_service.dart         # Firebase Analytics
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── splash_screen.dart
│   │   │   ├── phone_registration_screen.dart
│   │   │   ├── otp_screen.dart
│   │   │   ├── pin_creation_screen.dart
│   │   │   └── shop_details_screen.dart
│   │   ├── home/
│   │   │   ├── home_screen.dart
│   │   │   ├── products_screen.dart
│   │   │   ├── product_details_screen.dart
│   │   │   └── search_screen.dart
│   │   ├── cart/
│   │   │   ├── cart_screen.dart
│   │   │   └── checkout_screen.dart
│   │   ├── orders/
│   │   │   ├── orders_screen.dart
│   │   │   ├── order_details_screen.dart
│   │   │   └── order_confirmation_screen.dart
│   │   ├── loyalty/
│   │   │   └── loyalty_screen.dart
│   │   ├── profile/
│   │   │   ├── profile_screen.dart
│   │   │   ├── edit_profile_screen.dart
│   │   │   └── settings_screen.dart
│   │   └── notifications/
│   │       └── notifications_screen.dart
│   └── widgets/                           # Reusable widgets
│       ├── custom_button.dart
│       ├── custom_text_field.dart
│       ├── product_card.dart
│       ├── order_card.dart
│       ├── bottom_nav_bar.dart
│       └── app_header.dart
├── assets/
│   ├── images/
│   │   ├── logo.png
│   │   ├── splash.png
│   │   └── icons/
│   └── fonts/
├── android/                               # Android native code
├── ios/                                   # iOS native code
├── pubspec.yaml                           # Dependencies
├── pubspec.lock
├── .flutter-plugins
└── .flutter-plugins-dependencies
```

---

## Development Workflow

### Start Development

```bash
# Terminal 1: Backend (NestJS)
cd c:\Users\admin\Downloads\IPOO_Complete\backend
npm start

# Terminal 2: Flutter (Android Emulator)
cd c:\Users\admin\Downloads\IPOO_Complete\ipoo_mobile
flutter emulators --launch Pixel_4_API_30    # or your emulator
flutter run

# Terminal 3: Alternative - iOS Simulator (macOS)
open -a Simulator
flutter run -d macos
```

### Hot Reload & Hot Restart
```bash
# While app is running:
r     # Hot reload (code changes, no state reset)
R     # Hot restart (code changes, state reset)
q     # Quit

# Or use VSCode shortcuts:
# Ctrl+Shift+F5 = Hot Reload
# Ctrl+F5 = Hot Restart
```

---

## Dependencies (pubspec.yaml)

```yaml
name: ipoo_mobile
description: IPOO B2B Marketplace Mobile App
publish_to: 'none'

version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter

  # State Management & Navigation
  get: ^4.6.0                              # GetX - state management
  
  # HTTP & API
  http: ^1.1.0                             # HTTP client
  dio: ^5.3.0                              # Alternative HTTP (with interceptors)
  
  # Local Storage
  get_storage: ^2.1.0                      # Simple key-value storage
  flutter_secure_storage: ^9.0.0           # Secure token storage
  shared_preferences: ^2.2.0                # Alternative storage
  
  # Firebase
  firebase_core: ^2.24.0
  firebase_messaging: ^14.6.0              # Push notifications
  firebase_analytics: ^10.7.0              # Analytics
  
  # UI & Design
  flutter_svg: ^2.0.0                      # SVG support
  cached_network_image: ^3.3.0             # Image caching
  shimmer: ^3.0.0                          # Loading skeletons
  intl: ^0.18.0                            # Date formatting
  lottie: ^3.1.0                           # Lottie animations
  
  # Notifications
  flutter_local_notifications: ^14.1.0     # Local notifications
  
  # Input & Validation
  validators: ^3.0.0
  mask_text_input_formatter: ^2.4.0        # Input masking
  
  # Image Handling
  image_picker: ^1.0.0                     # Select images
  image_cropper: ^5.0.0                    # Crop images
  
  # HTTP Cache
  http_cache_manager: ^3.0.0                # Cache network responses
  
  # Logger
  logger: ^2.0.0                           # Debug logging
  
  # Device Info
  device_info_plus: ^9.0.0                 # Device information
  
  # Connectivity
  connectivity_plus: ^5.0.0                # Network status

dev_dependencies:
  flutter_test:
    sdk: flutter

  flutter_linter: ^4.0.0
  integration_test:
    sdk: flutter
```

---

## Recommended Development Tools

### VSCode Extensions
```
- Flutter (Dart Code)
- Dart (Dart Code)
- Flutter Widget Snippets
- Pubspec Assist
- REST Client
```

### Android Studio Plugins
```
- Flutter
- Dart
- Rainbow Brackets
```

### Terminal Commands for Development
```bash
# Check Flutter health
flutter doctor

# Get all dependencies
flutter pub get

# Update dependencies
flutter pub upgrade

# Run on Android emulator
flutter run

# Run on specific device
flutter run -d <device_id>

# List available devices
flutter devices

# Build APK for Android
flutter build apk --release

# Build iOS app
flutter build ios --release

# Run tests
flutter test

# Format code
dart format lib/

# Analyze code
flutter analyze
```

---

## Configuration Files

### pubspec.yaml (Assets)
```yaml
flutter:
  uses-material-design: true
  
  assets:
    - assets/images/
    - assets/images/icons/
    - assets/fonts/
  
  fonts:
    - family: Roboto
      fonts:
        - asset: assets/fonts/Roboto-Regular.ttf
        - asset: assets/fonts/Roboto-Bold.ttf
          weight: 700
```

### Android Config (android/app/build.gradle)
```gradle
android {
    compileSdk 34
    
    defaultConfig {
        applicationId "com.ipoo.mobile"
        minSdkVersion 21
        targetSdkVersion 34
        versionCode 1
        versionName "1.0.0"
    }
}
```

### iOS Config (ios/Podfile)
```
platform :ios, '11.0'
```

---

## Getting Started Commands

```bash
# 1. Create Flutter project
flutter create ipoo_mobile
cd ipoo_mobile

# 2. Get dependencies
flutter pub get

# 3. Generate necessary files
flutter gen-l10n  # Localization (optional)

# 4. Run on emulator/device
flutter run

# 5. View Flutter docs
flutter doctor -v
```

---

## Firebase Setup

### 1. Create Firebase Project
- Go to [firebase.google.com](https://firebase.google.com)
- Create new project: "IPOO Mobile"
- Register app (Android + iOS)
- Download google-services.json (Android)
- Download GoogleService-Info.plist (iOS)

### 2. Place Files
```
Android:   android/app/google-services.json
iOS:       ios/Runner/GoogleService-Info.plist
```

### 3. Enable Services in Firebase Console
- ✅ Cloud Messaging (FCM)
- ✅ Analytics
- ✅ Authentication (optional)
- ✅ Firestore (optional)

---

## Common Issues & Solutions

### Issue: Flutter not found
```bash
# Solution: Add to PATH
# Control Panel > System > Advanced > Environment Variables
# Add: C:\src\flutter\bin
```

### Issue: Android SDK not found
```bash
# Solution:
flutter config --android-sdk <path-to-android-sdk>
# Usually: C:\Users\<username>\AppData\Local\Android\Sdk
```

### Issue: Java version incompatible
```bash
# Solution: Set JAVA_HOME
set JAVA_HOME=C:\Program Files\Android\Android Studio\jre
```

### Issue: Emulator won't start
```bash
# Solution: Delete emulator and create new one
flutter emulators --delete Pixel_4_API_30
flutter emulators --launch Pixel_4_API_30
```

### Issue: gradle sync failed
```bash
# Solution: Clean and rebuild
cd android
./gradlew clean
./gradlew build
cd ..
flutter clean
flutter pub get
flutter run
```

---

## Next Steps

1. **Install Flutter SDK** (follow Prerequisites above)
2. **Create Flutter Project** (flutter create ipoo_mobile)
3. **Copy Project Files** (design system, API service, screens)
4. **Update pubspec.yaml** (add dependencies)
5. **Setup Firebase** (download config files)
6. **Run on Emulator** (flutter run)
7. **Start Building Screens** (implement 16 screens)

---

## Project Timeline

- **Week 1-2:** Foundation setup, design system, API service
- **Week 2-3:** Authentication flows (Phone → OTP → PIN)
- **Week 3-4:** Shopping experience (Home → Products → Cart)
- **Week 4-5:** Checkout & orders
- **Week 5-6:** Orders list, loyalty, profile
- **Week 6-7:** Notifications, Firebase integration
- **Week 7-8:** Testing, bug fixes, optimization
- **Week 8:** Build APK/IPA, app store submission prep

---

## Resources

- **Flutter Docs:** https://flutter.dev/docs
- **Dart Docs:** https://dart.dev/guides
- **GetX Docs:** https://github.com/jonataslaw/getx/wiki
- **Firebase Docs:** https://firebase.google.com/docs
- **Material Design:** https://m3.material.io
- **PubDev Packages:** https://pub.dev

---

**Status:** Ready for implementation  
**Created:** January 16, 2026
