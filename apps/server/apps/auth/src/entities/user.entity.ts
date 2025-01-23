import { ApiProperty } from '@nestjs/swagger';
import { Role } from '@prisma/client';

export class UserEntity {
  @ApiProperty({ description: 'Unique user identifier' })
  id: number;

  @ApiProperty({ description: 'User email address' })
  email: string;

  @ApiProperty({ description: 'User password (hashed)' })
  password: string;

  @ApiProperty({
    description: 'Password expiration timestamp',
    required: false,
  })
  expiresAt?: Date;

  @ApiProperty({
    description: 'One-time password',
    required: false,
  })
  otp?: string;

  @ApiProperty({ description: 'User role' })
  role: Role;

  @ApiProperty({ description: 'Account creation timestamp' })
  createdAt: Date;

  @ApiProperty({ description: 'Last profile update timestamp' })
  updatedAt: Date;

  @ApiProperty({
    description: 'Account verification status',
    default: false,
  })
  verified: boolean;

  @ApiProperty({
    description: 'Verification token',
    required: false,
  })
  verificationToken?: string;
}
