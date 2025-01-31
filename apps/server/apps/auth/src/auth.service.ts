import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  BadRequestException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
// import { Role } from '@prisma/client';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '@app/prisma';
import { EmailService } from './services/email.service';
import { UserEntity } from './entities/user.entity';
import {
  LoginResponseEntity,
  PasswordResetEntity,
} from './entities/auth.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { PasswordResetDto } from './dto/password-reset.dto';
import { Role } from '@prisma/client';
import { UAParser } from 'ua-parser-js';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private emailService: EmailService,
    private configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto): Promise<UserEntity> {
    const { fullName, email, password, gender } = registerDto;

    try {
      // Check if user already exists
      const existingUser = await this.prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        throw new ConflictException('User already exists');
      }

      // Generate email verification token

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      console.log(fullName);
      // Create user with profile and verification token
      const user = await this.prisma.user.create({
        data: {
          fullName,
          email,
          password: hashedPassword,
          role: Role.UNVERIFIED,
          gender,
        },
      });

      // Send verification email

      // Convert to UserEntity
      return {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        password: user.password,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Registration failed',
      );
    }
  }

  async login(loginDto: LoginDto): Promise<LoginResponseEntity> {
    const { email, password } = loginDto;

    try {
      const user = await this.prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }

      // Generate tokens
      const accessToken = this.generateAccessToken(user);
      const refreshToken = this.generateRefreshToken(user);

      return {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
          verify: user.verify,
        },
      };
    } catch (error) {
      this.logger.error(`Login error: ${error.message}`);
      throw error;
    }
  }

  async initiatePasswordReset(email: string): Promise<PasswordResetEntity> {
    try {
      const user = await this.prisma.user.findUnique({ where: { email } });

      if (!user) {
        throw new BadRequestException('User not found');
      }

      // Generate password reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

      // Save reset token
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          resetToken,
          resetTokenExpiry,
        },
      });

      // Send password reset email
      await this.emailService.sendPasswordResetEmail(email, resetToken);

      return {
        resetToken,
        expiresAt: resetTokenExpiry,
        email: user.email,
      };
    } catch (error) {
      this.logger.error(`Password reset initiation error: ${error.message}`);
      throw error;
    }
  }

  async resetPassword(resetDto: PasswordResetDto): Promise<boolean> {
    const { token, newPassword } = resetDto;

    try {
      // Find user with valid reset token
      const user = await this.prisma.user.findFirst({
        where: {
          resetToken: token,
          resetTokenExpiry: { gt: new Date() },
        },
      });

      if (!user) {
        throw new BadRequestException('Invalid or expired reset token');
      }

      // Hash new password
      const hashedPassword = await bcrypt.hash(newPassword, 10);

      // Update password and clear reset token
      await this.prisma.user.update({
        where: { id: user.id },
        data: {
          password: hashedPassword,
          resetToken: null,
          resetTokenExpiry: null,
        },
      });

      return true;
    } catch (error) {
      this.logger.error(`Password reset error: ${error.message}`);
      throw error;
    }
  }

  private generateAccessToken(user: any): string {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    return this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_ACCESS_SECRET'),
      expiresIn: '30D',
    });
  }

  private generateRefreshToken(user: any): string {
    const payload = {
      sub: user.id,
      email: user.email,
    };
    return this.jwtService.sign(payload, {
      secret: this.configService.get('JWT_REFRESH_SECRET'),
      expiresIn: '7d',
    });
  }

  async updateLastActive(userId: number) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { lastActive: new Date() },
    });
  }

  async logVisit(ip: string, userAgent: string) {
    try {
      const parser = new UAParser(userAgent);
      const deviceType = parser.getDevice().type || 'desktop';
      console.log(parser.getDevice());
      const exists = await this.prisma.visit.findFirst({
        where: { ip },
      });
      if (exists) {
        throw new NotFoundException('Visit already exists');
      }
      return this.prisma.visit.create({
        data: { ip, userAgent, deviceType },
      });
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to log visit',
      );
    }
  }
}
