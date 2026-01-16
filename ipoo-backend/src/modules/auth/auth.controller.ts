import { Controller, Post, Body, UseGuards, Request, HttpCode } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RegisterPhoneDto, VerifyOtpDto, SetPinDto, LoginDto } from './dtos';

@Controller('api/v1/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @HttpCode(200)
  async register(@Body() registerPhoneDto: RegisterPhoneDto) {
    return this.authService.registerPhone(registerPhoneDto);
  }

  @Post('verify-otp')
  @HttpCode(200)
  async verifyOtp(@Body() verifyOtpDto: VerifyOtpDto) {
    return this.authService.verifyOtp(verifyOtpDto);
  }

  @Post('set-pin')
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  async setPin(@Request() req: any, @Body() setPinDto: SetPinDto) {
    return this.authService.setPin(req.user.id, setPinDto);
  }

  @Post('login')
  @HttpCode(200)
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  async logout(@Request() req: any) {
    return this.authService.logout(req.user.id);
  }

  @Post('refresh-token')
  @UseGuards(JwtAuthGuard)
  @HttpCode(200)
  async refreshToken(@Request() req: any) {
    // Implement token refresh logic
    return { message: 'Token refreshed' };
  }
}
