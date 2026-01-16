import 'package:flutter/material.dart';
import 'package:get/get.dart';
import '../config/theme.dart';
import '../providers/auth_provider.dart';

class SplashScreen extends StatefulWidget {
  const SplashScreen({Key? key}) : super(key: key);

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> with TickerProviderStateMixin {
  late AnimationController _spinController;
  late AnimationController _fadeController;
  late Animation<double> _fadeAnimation;

  @override
  void initState() {
    super.initState();
    
    _spinController = AnimationController(
      duration: Duration(seconds: 2),
      vsync: this,
    )..repeat();

    _fadeController = AnimationController(
      duration: Duration(seconds: 1),
      vsync: this,
    );

    _fadeAnimation = Tween<double>(begin: 0.5, end: 1.0).animate(
      CurvedAnimation(parent: _fadeController, curve: Curves.easeInOut),
    );

    _fadeController.forward();

    _initializeApp();
  }

  void _initializeApp() async {
    // Simulate app initialization
    await Future.delayed(Duration(seconds: 3));

    // Check if user is already logged in
    final authProvider = Get.find<AuthProvider>();
    
    if (authProvider.isAuthenticated) {
      Get.offAllNamed('/home');
    } else {
      Get.offAllNamed('/phone-registration');
    }
  }

  @override
  void dispose() {
    _spinController.dispose();
    _fadeController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [
              AppTheme.primaryOrange.withOpacity(0.95),
              AppTheme.primaryOrange,
            ],
          ),
        ),
        child: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              // Logo
              FadeTransition(
                opacity: _fadeAnimation,
                child: Container(
                  width: 120,
                  height: 120,
                  decoration: BoxDecoration(
                    color: AppTheme.white,
                    borderRadius: BorderRadius.circular(AppTheme.radiusXl),
                    boxShadow: AppTheme.shadowXl,
                  ),
                  child: Center(
                    child: Text(
                      'IPOO',
                      style: TextStyle(
                        fontSize: 48,
                        fontWeight: FontWeight.w700,
                        color: AppTheme.primaryOrange,
                      ),
                    ),
                  ),
                ),
              ),
              
              SizedBox(height: AppTheme.xl),
              
              // Tagline
              FadeTransition(
                opacity: _fadeAnimation,
                child: Text(
                  'B2B Marketplace',
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w600,
                    color: AppTheme.white,
                  ),
                  textAlign: TextAlign.center,
                ),
              ),
              
              SizedBox(height: AppTheme.md),
              
              FadeTransition(
                opacity: _fadeAnimation,
                child: Text(
                  'For Retailers in Kenya',
                  style: TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w400,
                    color: AppTheme.white.withOpacity(0.9),
                  ),
                  textAlign: TextAlign.center,
                ),
              ),
              
              SizedBox(height: AppTheme.xxl),
              
              // Loading Spinner
              RotationTransition(
                turns: Tween(begin: 0.0, end: 1.0).animate(_spinController),
                child: Container(
                  width: 50,
                  height: 50,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: AppTheme.white.withOpacity(0.3),
                      width: 3,
                    ),
                  ),
                  child: Padding(
                    padding: EdgeInsets.all(AppTheme.sm),
                    child: CircularProgressIndicator(
                      valueColor: AlwaysStoppedAnimation<Color>(AppTheme.white),
                      strokeWidth: 3,
                    ),
                  ),
                ),
              ),
              
              SizedBox(height: AppTheme.xxl),
              
              // Loading text
              FadeTransition(
                opacity: _fadeAnimation,
                child: Text(
                  'Initializing...',
                  style: TextStyle(
                    fontSize: 12,
                    color: AppTheme.white.withOpacity(0.7),
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
