import { IsString, IsNotEmpty, Length, Matches } from 'class-validator';

export class RegisterPhoneDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+254\d{9}$/, {
    message: 'Phone must be in format +254XXXXXXXXX',
  })
  phone: string;
}

export class VerifyOtpDto {
  @IsString()
  @IsNotEmpty()
  sessionId: string;

  @IsString()
  @IsNotEmpty()
  @Length(4, 4)
  otp: string;
}

export class SetPinDto {
  @IsString()
  @IsNotEmpty()
  @Length(4, 4)
  pin: string;

  @IsString()
  @IsNotEmpty()
  @Length(4, 4)
  pinConfirm: string;
}

export class ShopDetailsDto {
  @IsString()
  @IsNotEmpty()
  shopName: string;

  @IsString()
  @IsNotEmpty()
  location: string;
}

export class LoginDto {
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+254\d{9}$/, {
    message: 'Phone must be in format +254XXXXXXXXX',
  })
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Length(4, 4)
  pin: string;
}

export class AuthResponseDto {
  token: string;
  userId: string;
  phone: string;
  shopName?: string;
  expiresIn: number;
}

export class SessionResponseDto {
  sessionId: string;
  expiresIn: number;
}
