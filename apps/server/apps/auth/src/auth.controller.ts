import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
} from '@nestjs/common';
import {
  ApiResponse,
  ApiTags,
  ApiOperation,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth-guard';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { UserEntity } from './entities/user.entity';
import { RolesGuard } from './roles.guard';
import { Roles } from './roles.decorator';
import { CreateAdminDto } from './dto/create-admin.dto';
import { Role } from '@prisma/client';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @ApiOperation({
    summary: 'Register a new user',
    description:
      'Users can register as buyers or sellers. Superadmin can register admin users.',
  })
  @ApiResponse({
    status: 201,
    description: 'User successfully registered',
    type: UserEntity,
  })
  async register(@Body() registerDto: RegisterDto, @Request() req) {
    return this.authService.register(registerDto, req.user);
  }

  @Post('verify-email')
  @ApiOperation({ summary: 'Verify user email' })
  async verifyEmail(@Body() verifyEmailDto: VerifyEmailDto) {
    return this.authService.verifyEmail(verifyEmailDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('resend-verification')
  @ApiOperation({ summary: 'Resend email verification' })
  async resendVerificationEmail(@Body('email') email: string) {
    return this.authService.resendVerificationEmail(email);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user profile' })
  getProfile(@Request() req) {
    return req.user;
  }

  @Post('create-admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  @ApiOperation({
    summary: 'Create a new admin account',
    description:
      'Only superadmin can create admin accounts. Requires a valid JWT token with SUPERADMIN role.',
  })
  @ApiResponse({
    status: 201,
    description: 'Admin account successfully created',
    type: UserEntity,
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized: Only superadmin can create admin accounts',
  })
  @ApiResponse({
    status: 409,
    description: 'Conflict: User with this email already exists',
  })
  @ApiBearerAuth()
  async createAdmin(@Body() createAdminDto: CreateAdminDto, @Request() req) {
    return this.authService.createAdminBySuper(createAdminDto, req.user);
  }
}
