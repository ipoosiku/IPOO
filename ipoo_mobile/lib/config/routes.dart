import 'package:get/get.dart';
import '../screens/splash_screen.dart';
import '../screens/auth/phone_registration_screen.dart';
import '../screens/auth/otp_verification_screen.dart';
import '../screens/auth/pin_creation_screen.dart';
import '../screens/auth/shop_details_screen.dart';
import '../screens/auth/login_screen.dart';

class AppRouter {
  static final List<GetPage> pages = [
    GetPage(
      name: '/splash',
      page: () => const SplashScreen(),
      transition: Transition.fade,
    ),
    GetPage(
      name: '/phone-registration',
      page: () => const PhoneRegistrationScreen(),
      transition: Transition.rightToLeft,
    ),
    GetPage(
      name: '/otp-verification',
      page: () => const OTPVerificationScreen(),
      transition: Transition.rightToLeft,
    ),
    GetPage(
      name: '/pin-creation',
      page: () => const PINCreationScreen(),
      transition: Transition.rightToLeft,
    ),
    GetPage(
      name: '/shop-details',
      page: () => const ShopDetailsScreen(),
      transition: Transition.rightToLeft,
    ),
    GetPage(
      name: '/login',
      page: () => const LoginScreen(),
      transition: Transition.rightToLeft,
    ),
    // Add more routes here (products, cart, orders, etc.)
    // GetPage(
    //   name: '/home',
    //   page: () => const HomeScreen(),
    //   transition: Transition.fade,
    // ),
  ];
}
