import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseEntity {
  @ApiProperty({ description: 'Access token for authentication' })
  accessToken: string;

  @ApiProperty({ description: 'Refresh token' })
  refreshToken: string;

  @ApiProperty({ description: 'User information' })
  user: {
    id: number;
    fullName: string;
    email: string;
    role: string;
    verify: boolean;
  };
}

export class VerificationEntity {
  @ApiProperty({ description: 'Verification token' })
  token: string;

  @ApiProperty({ description: 'Token expiration timestamp' })
  expiresAt: Date;

  @ApiProperty({ description: 'Verification status' })
  isVerified: boolean;

  @ApiProperty({
    description: 'Whether the email was already verified',
    required: false,
  })
  alreadyVerified?: boolean;
}

export class PasswordResetEntity {
  @ApiProperty({ description: 'Password reset token' })
  resetToken: string;

  @ApiProperty({ description: 'Token expiration timestamp' })
  expiresAt: Date;

  @ApiProperty({ description: 'User email' })
  email: string;
}
