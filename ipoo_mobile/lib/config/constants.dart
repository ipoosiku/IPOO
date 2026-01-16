// API Configuration
class AppConstants {
  // API Endpoints
  static const String baseUrl = 'http://localhost:3000/api/v1';
  // For device emulator: http://10.0.2.2:3000/api/v1
  // For physical device: http://<your-ip>:3000/api/v1
  
  // Auth Endpoints
  static const String authRegister = '/auth/register';
  static const String authVerifyOtp = '/auth/verify-otp';
  static const String authSetPin = '/auth/set-pin';
  static const String authLogin = '/auth/login';
  static const String authLogout = '/auth/logout';
  static const String authRefreshToken = '/auth/refresh-token';
  
  // Product Endpoints
  static const String productsGet = '/products';
  static const String productsSearch = '/products/search';
  static const String productsCategory = '/products/categories';
  
  // Cart Endpoints
  static const String cartGet = '/cart';
  static const String cartAdd = '/cart/add';
  static const String cartUpdate = '/cart/update';
  static const String cartRemove = '/cart/remove';
  static const String cartClear = '/cart/clear';
  
  // Order Endpoints
  static const String ordersGet = '/orders';
  static const String ordersCreate = '/orders/create';
  static const String ordersCancel = '/orders/cancel';
  
  // Loyalty Endpoints
  static const String loyaltyPoints = '/loyalty/points';
  static const String loyaltyRewards = '/loyalty/rewards';
  static const String loyaltyRedeem = '/loyalty/redeem';
  
  // Profile Endpoints
  static const String profileGet = '/profile';
  static const String profileUpdate = '/profile/update';
  static const String profileUploadAvatar = '/profile/avatar';
  
  // Notification Endpoints
  static const String notificationsGet = '/notifications';
  static const String notificationsMarkRead = '/notifications/mark-read';
  
  // Storage Keys
  static const String storageAuthToken = 'auth_token';
  static const String storageUserId = 'user_id';
  static const String storageUserPhone = 'user_phone';
  static const String storageCart = 'cart_items';
  static const String storageUserProfile = 'user_profile';
  
  // OTP
  static const int otpLength = 4;
  static const int otpResendTimeout = 60; // seconds
  
  // PIN
  static const int pinLength = 4;
  
  // Pagination
  static const int pageLimit = 20;
  
  // Timeouts
  static const int apiTimeout = 30; // seconds
  static const int connectTimeout = 10; // seconds
  
  // Notifications
  static const String fcmChannelId = 'ipoo_notifications';
  static const String fcmChannelName = 'IPOO Notifications';
}
