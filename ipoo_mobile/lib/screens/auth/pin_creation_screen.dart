import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:logger/logger.dart';
import '../../config/theme.dart';
import '../../providers/auth_provider.dart';

class PINCreationScreen extends StatefulWidget {
  const PINCreationScreen({Key? key}) : super(key: key);

  @override
  State<PINCreationScreen> createState() => _PINCreationScreenState();
}

class _PINCreationScreenState extends State<PINCreationScreen> {
  final _logger = Logger();
  final _pinController = TextEditingController();
  final _confirmPinController = TextEditingController();

  bool _showPin = false;
  bool _showConfirmPin = false;
  bool _pinsMatch = false;

  @override
  void dispose() {
    _pinController.dispose();
    _confirmPinController.dispose();
    super.dispose();
  }

  void _checkPinsMatch() {
    setState(() {
      _pinsMatch = _pinController.text == _confirmPinController.text &&
          _pinController.text.length == 4;
    });
  }

  void _handleSetPin() async {
    if (!_pinsMatch) {
      _logger.e('PINs do not match');
      return;
    }

    final authProvider = Get.find<AuthProvider>();

    try {
      await authProvider.setPin(_pinController.text, _confirmPinController.text);
      // On success, navigate to shop details
      Get.toNamed('/shop-details');
    } catch (e) {
      _logger.e('PIN setup error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    final authProvider = Get.find<AuthProvider>();

    return Scaffold(
      backgroundColor: AppTheme.gray50,
      appBar: AppBar(
        backgroundColor: AppTheme.gray50,
        elevation: 0,
        leading: IconButton(
          icon: Icon(Icons.arrow_back, color: AppTheme.darkBlack),
          onPressed: () => Get.back(),
        ),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: EdgeInsets.symmetric(horizontal: 20, vertical: 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Header
              Text(
                'Create Your PIN',
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.w700,
                  color: AppTheme.darkBlack,
                ),
              ),
              SizedBox(height: 8),
              Text(
                'Set a 4-digit PIN to secure your account',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w400,
                  color: AppTheme.gray600,
                ),
              ),
              SizedBox(height: 40),

              // PIN Field
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Enter PIN',
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.darkBlack,
                    ),
                  ),
                  SizedBox(height: 8),
                  TextField(
                    controller: _pinController,
                    obscureText: !_showPin,
                    keyboardType: TextInputType.number,
                    maxLength: 4,
                    decoration: InputDecoration(
                      counterText: '',
                      hintText: '• • • •',
                      hintStyle: TextStyle(
                        fontSize: 24,
                        color: AppTheme.gray300,
                        letterSpacing: 8,
                      ),
                      contentPadding: EdgeInsets.symmetric(
                        horizontal: 16,
                        vertical: 14,
                      ),
                      suffixIcon: GestureDetector(
                        onTap: () {
                          setState(() => _showPin = !_showPin);
                        },
                        child: Icon(
                          _showPin ? Icons.visibility : Icons.visibility_off,
                          color: AppTheme.gray400,
                        ),
                      ),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide(
                          color: AppTheme.gray300,
                          width: 1,
                        ),
                      ),
                      enabledBorder: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide(
                          color: AppTheme.gray300,
                          width: 1,
                        ),
                      ),
                      focusedBorder: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide(
                          color: AppTheme.primaryOrange,
                          width: 2,
                        ),
                      ),
                    ),
                    style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 8,
                      color: AppTheme.darkBlack,
                    ),
                    onChanged: (_) => _checkPinsMatch(),
                  ),
                  SizedBox(height: 8),
                  Text(
                    'Must be exactly 4 digits',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w400,
                      color: AppTheme.gray500,
                    ),
                  ),
                ],
              ),

              SizedBox(height: 24),

              // Confirm PIN Field
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Confirm PIN',
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w600,
                      color: AppTheme.darkBlack,
                    ),
                  ),
                  SizedBox(height: 8),
                  TextField(
                    controller: _confirmPinController,
                    obscureText: !_showConfirmPin,
                    keyboardType: TextInputType.number,
                    maxLength: 4,
                    decoration: InputDecoration(
                      counterText: '',
                      hintText: '• • • •',
                      hintStyle: TextStyle(
                        fontSize: 24,
                        color: AppTheme.gray300,
                        letterSpacing: 8,
                      ),
                      contentPadding: EdgeInsets.symmetric(
                        horizontal: 16,
                        vertical: 14,
                      ),
                      suffixIcon: GestureDetector(
                        onTap: () {
                          setState(() =>
                              _showConfirmPin = !_showConfirmPin);
                        },
                        child: Icon(
                          _showConfirmPin
                              ? Icons.visibility
                              : Icons.visibility_off,
                          color: AppTheme.gray400,
                        ),
                      ),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide(
                          color: _pinsMatch &&
                                  _confirmPinController.text.length == 4
                              ? AppTheme.successGreen
                              : AppTheme.gray300,
                          width: 1,
                        ),
                      ),
                      enabledBorder: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide(
                          color: _pinsMatch &&
                                  _confirmPinController.text.length == 4
                              ? AppTheme.successGreen
                              : AppTheme.gray300,
                          width: 1,
                        ),
                      ),
                      focusedBorder: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(8),
                        borderSide: BorderSide(
                          color: AppTheme.primaryOrange,
                          width: 2,
                        ),
                      ),
                    ),
                    style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 8,
                      color: AppTheme.darkBlack,
                    ),
                    onChanged: (_) => _checkPinsMatch(),
                  ),
                  SizedBox(height: 8),
                  _pinsMatch && _confirmPinController.text.length == 4
                      ? Row(
                          children: [
                            Icon(
                              Icons.check_circle,
                              color: AppTheme.successGreen,
                              size: 16,
                            ),
                            SizedBox(width: 6),
                            Text(
                              'PINs match',
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w500,
                                color: AppTheme.successGreen,
                              ),
                            ),
                          ],
                        )
                      : Text(
                          'Enter matching PIN',
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w400,
                            color: AppTheme.gray500,
                          ),
                        ),
                ],
              ),

              SizedBox(height: 40),

              // Error message
              Obx(() {
                if (authProvider.authError.value != null) {
                  return Column(
                    children: [
                      Container(
                        padding: EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: AppTheme.errorRed.withOpacity(0.1),
                          border: Border.all(
                            color: AppTheme.errorRed.withOpacity(0.3),
                          ),
                          borderRadius: BorderRadius.circular(8),
                        ),
                        child: Row(
                          children: [
                            Icon(
                              Icons.error_outline,
                              color: AppTheme.errorRed,
                              size: 20,
                            ),
                            SizedBox(width: 12),
                            Expanded(
                              child: Text(
                                authProvider.authError.value!,
                                style: TextStyle(
                                  fontSize: 14,
                                  fontWeight: FontWeight.w500,
                                  color: AppTheme.errorRed,
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                      SizedBox(height: 20),
                    ],
                  );
                }
                return SizedBox.shrink();
              }),

              // Create PIN Button
              Obx(
                () => SizedBox(
                  width: double.infinity,
                  height: 48,
                  child: ElevatedButton(
                    onPressed: (authProvider.isLoading.value ||
                            !_pinsMatch)
                        ? null
                        : _handleSetPin,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppTheme.primaryOrange,
                      disabledBackgroundColor: AppTheme.gray300,
                      elevation: 0,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(8),
                      ),
                    ),
                    child: authProvider.isLoading.value
                        ? SizedBox(
                            width: 20,
                            height: 20,
                            child: CircularProgressIndicator(
                              strokeWidth: 2,
                              valueColor: AlwaysStoppedAnimation<Color>(
                                AppTheme.white,
                              ),
                            ),
                          )
                        : Text(
                            'Create PIN',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w600,
                              color: AppTheme.white,
                            ),
                          ),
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
