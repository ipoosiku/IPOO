import 'package:get/get.dart';
import 'package:get_storage/get_storage.dart';
import 'package:logger/logger.dart';
import '../config/constants.dart';
import '../services/api_service.dart';

class AuthProvider extends GetxController {
  final apiService = ApiService.instance;
  final storage = GetStorage();
  final logger = Logger();

  // Observable states
  final isLoading = false.obs;
  final isLoggedIn = false.obs;
  final userToken = Rxn<String>();
  final userId = Rxn<String>();
  final userPhone = Rxn<String>();
  final authError = Rxn<String>();

  // Temporary variables for multi-step auth
  late String _registrationSessionId;
  late String _registeredPhone;

  @override
  void onInit() {
    super.onInit();
    _loadSavedAuth();
  }

  // Load saved authentication from local storage
  void _loadSavedAuth() {
    final token = storage.read(AppConstants.storageAuthToken);
    final userId = storage.read(AppConstants.storageUserId);
    final phone = storage.read(AppConstants.storageUserPhone);

    if (token != null && userId != null) {
      userToken.value = token;
      this.userId.value = userId;
      userPhone.value = phone;
      isLoggedIn.value = true;
      logger.i('Auth restored from storage');
    }
  }

  // Step 1: Register Phone Number
  Future<void> registerPhone(String phone) async {
    try {
      isLoading.value = true;
      authError.value = null;

      final response = await apiService.registerPhone(phone);
      _registrationSessionId = response['sessionId'];
      _registeredPhone = phone;

      logger.i('Phone registered successfully: $phone');
    } catch (e) {
      authError.value = e.toString();
      logger.e('Phone registration failed: $e');
      rethrow;
    } finally {
      isLoading.value = false;
    }
  }

  // Step 2: Verify OTP
  Future<void> verifyOtp(String otp) async {
    try {
      isLoading.value = true;
      authError.value = null;

      final response = await apiService.verifyOtp(_registrationSessionId, otp);
      // OTP verified, now need to set PIN

      logger.i('OTP verified successfully');
    } catch (e) {
      authError.value = 'Invalid OTP. Please try again.';
      logger.e('OTP verification failed: $e');
      rethrow;
    } finally {
      isLoading.value = false;
    }
  }

  // Step 3: Set PIN
  Future<void> setPin(String pin, String pinConfirm) async {
    try {
      isLoading.value = true;
      authError.value = null;

      if (pin != pinConfirm) {
        throw Exception('PIN does not match');
      }

      final response = await apiService.setPin(pin, pinConfirm);
      
      // Save token and user info
      userToken.value = response['token'];
      userId.value = response['userId'];
      userPhone.value = _registeredPhone;

      storage.write(AppConstants.storageAuthToken, response['token']);
      storage.write(AppConstants.storageUserId, response['userId']);
      storage.write(AppConstants.storageUserPhone, _registeredPhone);

      logger.i('PIN set successfully');
    } catch (e) {
      authError.value = e.toString();
      logger.e('PIN setup failed: $e');
      rethrow;
    } finally {
      isLoading.value = false;
    }
  }

  // Login with Phone + PIN (for returning users)
  Future<void> login(String phone, String pin) async {
    try {
      isLoading.value = true;
      authError.value = null;

      final response = await apiService.login(phone, pin);

      userToken.value = response['token'];
      userId.value = response['userId'];
      userPhone.value = phone;
      isLoggedIn.value = true;

      storage.write(AppConstants.storageAuthToken, response['token']);
      storage.write(AppConstants.storageUserId, response['userId']);
      storage.write(AppConstants.storageUserPhone, phone);

      logger.i('Login successful: $phone');
    } catch (e) {
      authError.value = 'Login failed. Please check your credentials.';
      logger.e('Login failed: $e');
      rethrow;
    } finally {
      isLoading.value = false;
    }
  }

  // Logout
  Future<void> logout() async {
    try {
      isLoading.value = true;
      
      await apiService.logout();
      
      // Clear auth data
      userToken.value = null;
      userId.value = null;
      userPhone.value = null;
      isLoggedIn.value = false;
      
      storage.erase();
      
      logger.i('Logout successful');
    } catch (e) {
      logger.e('Logout failed: $e');
      // Still clear local auth even if API fails
      userToken.value = null;
      userId.value = null;
      userPhone.value = null;
      isLoggedIn.value = false;
      storage.erase();
    } finally {
      isLoading.value = false;
    }
  }

  // Check if user is authenticated
  bool get isAuthenticated => isLoggedIn.value && userToken.value != null;

  // Get auth token
  String? get authToken => userToken.value;

  // Clear error
  void clearError() => authError.value = null;
}
