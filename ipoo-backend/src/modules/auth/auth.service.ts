import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { User } from '@src/database/entities';
import {
  RegisterPhoneDto,
  VerifyOtpDto,
  SetPinDto,
  LoginDto,
  AuthResponseDto,
  SessionResponseDto,
} from './dtos';

@Injectable()
export class AuthService {
  private otpStore = new Map<string, { phone: string; otp: string; expiresAt: number; attempts: number }>();

  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async registerPhone(registerPhoneDto: RegisterPhoneDto): Promise<SessionResponseDto> {
    const { phone } = registerPhoneDto;

    // Check if user exists
    const existingUser = await this.userRepository.findOne({ where: { phone } });

    // Generate OTP
    const otp = this.generateOtp();
    const sessionId = uuid();
    const expiresIn = 600; // 10 minutes

    // Store OTP with expiration
    this.otpStore.set(sessionId, {
      phone,
      otp,
      expiresAt: Date.now() + expiresIn * 1000,
      attempts: 0,
    });

    // TODO: Send OTP via Twilio
    console.log(`📱 OTP for ${phone}: ${otp}`);

    return {
      sessionId,
      expiresIn,
    };
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto): Promise<{ token: string; userId?: string }> {
    const { sessionId, otp } = verifyOtpDto;

    const otpData = this.otpStore.get(sessionId);
    if (!otpData) {
      throw new BadRequestException('Invalid or expired session');
    }

    if (otpData.expiresAt < Date.now()) {
      this.otpStore.delete(sessionId);
      throw new BadRequestException('OTP expired');
    }

    if (otpData.attempts >= 5) {
      this.otpStore.delete(sessionId);
      throw new BadRequestException('Too many attempts');
    }

    if (otp !== otpData.otp) {
      otpData.attempts++;
      throw new BadRequestException('Invalid OTP');
    }

    // Clean up OTP
    this.otpStore.delete(sessionId);

    // Check if user exists
    let user = await this.userRepository.findOne({
      where: { phone: otpData.phone },
    });

    // If new user, create account
    if (!user) {
      user = this.userRepository.create({
        phone: otpData.phone,
        pinHash: '', // Will be set in setPIN
      });
      await this.userRepository.save(user);
    }

    // Generate temporary token (expires quickly if no PIN set)
    const token = this.jwtService.sign(
      {
        userId: user.id,
        phone: user.phone,
        type: 'temp',
      },
      { expiresIn: '15m' },
    );

    return {
      token,
      userId: user.id,
    };
  }

  async setPin(userId: string, setPinDto: SetPinDto): Promise<AuthResponseDto> {
    const { pin, pinConfirm } = setPinDto;

    if (pin !== pinConfirm) {
      throw new BadRequestException('PINs do not match');
    }

    if (pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      throw new BadRequestException('PIN must be 4 digits');
    }

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Hash PIN
    const pinHash = await bcrypt.hash(pin, 10);
    user.pinHash = pinHash;
    await this.userRepository.save(user);

    // Generate JWT token
    const token = this.jwtService.sign(
      {
        userId: user.id,
        phone: user.phone,
      },
      { expiresIn: '30d' },
    );

    return {
      token,
      userId: user.id,
      phone: user.phone,
      shopName: user.shopName,
      expiresIn: 2592000, // 30 days
    };
  }

  async login(loginDto: LoginDto): Promise<AuthResponseDto> {
    const { phone, pin } = loginDto;

    const user = await this.userRepository.findOne({ where: { phone } });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Verify PIN
    const isPinValid = await bcrypt.compare(pin, user.pinHash);
    if (!isPinValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Update last login
    user.lastLoginAt = new Date();
    await this.userRepository.save(user);

    // Generate JWT token
    const token = this.jwtService.sign(
      {
        userId: user.id,
        phone: user.phone,
      },
      { expiresIn: '30d' },
    );

    return {
      token,
      userId: user.id,
      phone: user.phone,
      shopName: user.shopName,
      expiresIn: 2592000,
    };
  }

  async logout(userId: string): Promise<{ message: string }> {
    // In production, you might want to blacklist the token
    return { message: 'Logged out successfully' };
  }

  private generateOtp(): string {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }
}
