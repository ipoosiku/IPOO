import 'package:dio/dio.dart';
import 'package:get/get.dart';
import 'package:get_storage/get_storage.dart';
import 'package:logger/logger.dart';
import '../config/constants.dart';

class ApiService extends GetxService {
  late Dio dio;
  final logger = Logger();
  final storage = GetStorage();

  static ApiService get instance => Get.find<ApiService>();

  @override
  void onInit() {
    super.onInit();
    _initDio();
  }

  void _initDio() {
    dio = Dio(
      BaseOptions(
        baseUrl: AppConstants.baseUrl,
        connectTimeout: Duration(seconds: AppConstants.connectTimeout),
        receiveTimeout: Duration(seconds: AppConstants.apiTimeout),
        sendTimeout: Duration(seconds: AppConstants.apiTimeout),
      ),
    );

    // Request Interceptor
    dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) async {
          // Add JWT token to header
          final token = storage.read(AppConstants.storageAuthToken);
          if (token != null) {
            options.headers['Authorization'] = 'Bearer $token';
          }
          
          options.headers['Content-Type'] = 'application/json';
          logger.i('REQUEST: ${options.method} ${options.path}');
          logger.d('Headers: ${options.headers}');
          
          return handler.next(options);
        },
        onResponse: (response, handler) {
          logger.i('RESPONSE: ${response.statusCode} ${response.requestPath}');
          logger.d('Data: ${response.data}');
          return handler.next(response);
        },
        onError: (DioException e, handler) {
          logger.e('ERROR: ${e.message}', stackTrace: e.stackTrace);
          
          // Handle 401 - Unauthorized
          if (e.response?.statusCode == 401) {
            logger.w('Unauthorized - clearing auth');
            storage.erase();
            Get.offAllNamed('/splash');
          }
          
          return handler.next(e);
        },
      ),
    );
  }

  // Helper method for handling responses
  Future<dynamic> _handleResponse(Future<Response> request) async {
    try {
      final response = await request;
      
      if (response.statusCode == 200 || response.statusCode == 201) {
        return response.data;
      } else {
        throw DioException(
          requestOptions: response.requestOptions,
          error: response.data['message'] ?? 'Unknown error',
          type: DioExceptionType.badResponse,
          response: response,
        );
      }
    } on DioException {
      rethrow;
    } catch (e) {
      throw DioException(
        requestOptions: RequestOptions(path: ''),
        error: e.toString(),
        type: DioExceptionType.unknown,
      );
    }
  }

  // ==================== AUTH APIs ====================
  
  Future<Map<String, dynamic>> registerPhone(String phone) async {
    return _handleResponse(
      dio.post(
        AppConstants.authRegister,
        data: {'phone': phone},
      ),
    );
  }

  Future<Map<String, dynamic>> verifyOtp(String sessionId, String otp) async {
    return _handleResponse(
      dio.post(
        AppConstants.authVerifyOtp,
        data: {
          'sessionId': sessionId,
          'otp': otp,
        },
      ),
    );
  }

  Future<Map<String, dynamic>> setPin(String pin, String pinConfirm) async {
    return _handleResponse(
      dio.post(
        AppConstants.authSetPin,
        data: {
          'pin': pin,
          'pinConfirm': pinConfirm,
        },
      ),
    );
  }

  Future<Map<String, dynamic>> login(String phone, String pin) async {
    return _handleResponse(
      dio.post(
        AppConstants.authLogin,
        data: {
          'phone': phone,
          'pin': pin,
        },
      ),
    );
  }

  Future<void> logout() async {
    return _handleResponse(
      dio.post(AppConstants.authLogout),
    );
  }

  // ==================== PRODUCT APIs ====================
  
  Future<Map<String, dynamic>> getProducts({
    int page = 1,
    int limit = AppConstants.pageLimit,
  }) async {
    return _handleResponse(
      dio.get(
        AppConstants.productsGet,
        queryParameters: {
          'page': page,
          'limit': limit,
        },
      ),
    );
  }

  Future<Map<String, dynamic>> getProduct(String productId) async {
    return _handleResponse(
      dio.get('${AppConstants.productsGet}/$productId'),
    );
  }

  Future<Map<String, dynamic>> searchProducts(String query) async {
    return _handleResponse(
      dio.get(
        AppConstants.productsSearch,
        queryParameters: {'q': query},
      ),
    );
  }

  Future<List<dynamic>> getCategories() async {
    final response = await _handleResponse(
      dio.get(AppConstants.productsCategory),
    );
    return response is List ? response : response['categories'] ?? [];
  }

  // ==================== CART APIs ====================
  
  Future<Map<String, dynamic>> getCart() async {
    return _handleResponse(
      dio.get(AppConstants.cartGet),
    );
  }

  Future<Map<String, dynamic>> addToCart(String productId, int quantity) async {
    return _handleResponse(
      dio.post(
        AppConstants.cartAdd,
        data: {
          'productId': productId,
          'quantity': quantity,
        },
      ),
    );
  }

  Future<Map<String, dynamic>> updateCart(String cartItemId, int quantity) async {
    return _handleResponse(
      dio.put(
        '${AppConstants.cartUpdate}/$cartItemId',
        data: {'quantity': quantity},
      ),
    );
  }

  Future<void> removeFromCart(String cartItemId) async {
    return _handleResponse(
      dio.delete('${AppConstants.cartRemove}/$cartItemId'),
    );
  }

  Future<void> clearCart() async {
    return _handleResponse(
      dio.post(AppConstants.cartClear),
    );
  }

  // ==================== ORDER APIs ====================
  
  Future<Map<String, dynamic>> getOrders({
    int page = 1,
    String? status,
  }) async {
    return _handleResponse(
      dio.get(
        AppConstants.ordersGet,
        queryParameters: {
          'page': page,
          if (status != null) 'status': status,
        },
      ),
    );
  }

  Future<Map<String, dynamic>> getOrder(String orderId) async {
    return _handleResponse(
      dio.get('${AppConstants.ordersGet}/$orderId'),
    );
  }

  Future<Map<String, dynamic>> createOrder(Map<String, dynamic> orderData) async {
    return _handleResponse(
      dio.post(
        AppConstants.ordersCreate,
        data: orderData,
      ),
    );
  }

  Future<Map<String, dynamic>> cancelOrder(String orderId) async {
    return _handleResponse(
      dio.post('${AppConstants.ordersCancel}/$orderId'),
    );
  }

  // ==================== LOYALTY APIs ====================
  
  Future<Map<String, dynamic>> getLoyaltyPoints() async {
    return _handleResponse(
      dio.get(AppConstants.loyaltyPoints),
    );
  }

  Future<List<dynamic>> getRewards() async {
    final response = await _handleResponse(
      dio.get(AppConstants.loyaltyRewards),
    );
    return response is List ? response : response['rewards'] ?? [];
  }

  Future<Map<String, dynamic>> redeemReward(String rewardId) async {
    return _handleResponse(
      dio.post(
        AppConstants.loyaltyRedeem,
        data: {'rewardId': rewardId},
      ),
    );
  }

  // ==================== PROFILE APIs ====================
  
  Future<Map<String, dynamic>> getProfile() async {
    return _handleResponse(
      dio.get(AppConstants.profileGet),
    );
  }

  Future<Map<String, dynamic>> updateProfile(Map<String, dynamic> data) async {
    return _handleResponse(
      dio.put(
        AppConstants.profileUpdate,
        data: data,
      ),
    );
  }

  Future<Map<String, dynamic>> uploadAvatar(String filePath) async {
    final file = await MultipartFile.fromFile(filePath);
    final formData = FormData.fromMap({
      'avatar': file,
    });
    
    return _handleResponse(
      dio.post(
        AppConstants.profileUploadAvatar,
        data: formData,
      ),
    );
  }

  // ==================== NOTIFICATION APIs ====================
  
  Future<Map<String, dynamic>> getNotifications({
    int page = 1,
    bool? unreadOnly,
  }) async {
    return _handleResponse(
      dio.get(
        AppConstants.notificationsGet,
        queryParameters: {
          'page': page,
          if (unreadOnly != null) 'unreadOnly': unreadOnly,
        },
      ),
    );
  }

  Future<void> markNotificationAsRead(String notificationId) async {
    return _handleResponse(
      dio.put(
        '${AppConstants.notificationsMarkRead}/$notificationId',
      ),
    );
  }

  Future<void> markAllNotificationsAsRead() async {
    return _handleResponse(
      dio.put(AppConstants.notificationsMarkRead),
    );
  }
}
