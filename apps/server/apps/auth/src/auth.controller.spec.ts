import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { VerifyEmailDto } from './dto/verify-email.dto';
import { Role } from '@prisma/client';
import { UserEntity } from './entities/user.entity';
import { VerificationEntity } from './entities/auth.entity';
import { ConflictException } from '@nestjs/common';
import { UnauthorizedException } from '@nestjs/common';
import { BadRequestException } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';

describe('AuthController', () => {
  let authController: AuthController;
  let mockAuthService: Partial<AuthService>;

  beforeEach(async () => {
    // Create a mock AuthService with the methods we'll test
    mockAuthService = {
      register: jest.fn(),
      login: jest.fn(),
      verifyEmail: jest.fn(),
      resendVerificationEmail: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    authController = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(authController).toBeDefined();
  });

  describe('register', () => {
    const mockSuperadmin = {
      id: 1,
      email: 'superadmin@example.com',
      role: Role.SUPERADMIN,
    };

    it('should register a new user', async () => {
      const registerDto: RegisterDto = {
        email: 'test@example.com',
        password: 'password123',
        fullName: 'Test User',
        role: Role.BUYER,
      };

      const expectedResult: UserEntity = {
        id: 1,
        email: 'test@example.com',
        role: Role.BUYER,
        password: 'mockedHashedPassword', // Mock hashed password
        createdAt: new Date(), // Mock creation timestamp
        updatedAt: new Date(), // Mock update timestamp
        verified: false, // Mock verification status
      };
      jest.spyOn(mockAuthService, 'register').mockResolvedValue(expectedResult);

      const mockRequest = {
        user: mockSuperadmin,
      };

      const result = await authController.register(registerDto, mockRequest);
      expect(result).toEqual(expectedResult);
      expect(mockAuthService.register).toHaveBeenCalledWith(
        registerDto,
        mockSuperadmin,
      );
    });

    it('should register a new admin user when called by a superadmin', async () => {
      const registerDto: RegisterDto = {
        email: 'admin@example.com',
        password: 'password123',
        fullName: 'Admin User',
        role: Role.ADMIN,
      };

      const expectedResult: UserEntity = {
        id: 2,
        email: 'admin@example.com',
        role: Role.ADMIN,
        password: 'mockedHashedPassword',
        createdAt: new Date(),
        updatedAt: new Date(),
        verified: false,
      };
      jest.spyOn(mockAuthService, 'register').mockResolvedValue(expectedResult);

      const mockRequest = {
        user: mockSuperadmin,
      };

      const result = await authController.register(registerDto, mockRequest);
      expect(result).toEqual(expectedResult);
      expect(mockAuthService.register).toHaveBeenCalledWith(
        registerDto,
        mockSuperadmin,
      );
    });

    it('should throw UnauthorizedException when a non-superadmin tries to create an admin user', async () => {
      const registerDto: RegisterDto = {
        email: 'admin@example.com',
        password: 'password123',
        fullName: 'Admin User',
        role: Role.ADMIN,
      };

      const mockNonSuperadmin = {
        id: 2,
        email: 'user@example.com',
        role: Role.BUYER,
      };

      jest
        .spyOn(mockAuthService, 'register')
        .mockRejectedValue(
          new UnauthorizedException('Only superadmin can create admin users'),
        );

      const mockRequest = {
        user: mockNonSuperadmin,
      };

      await expect(
        authController.register(registerDto, mockRequest),
      ).rejects.toThrow(UnauthorizedException);
      expect(mockAuthService.register).toHaveBeenCalledWith(
        registerDto,
        mockNonSuperadmin,
      );
    });

    it('should throw an error when registering with an existing email', async () => {
      const registerDto: RegisterDto = {
        email: 'existing@example.com',
        password: 'password123',
        fullName: 'Existing User',
        role: Role.BUYER,
      };

      const mockRequest = {
        user: mockSuperadmin,
      };

      jest
        .spyOn(mockAuthService, 'register')
        .mockRejectedValue(new ConflictException('User already exists'));

      await expect(
        authController.register(registerDto, mockRequest),
      ).rejects.toThrow(ConflictException);
      expect(mockAuthService.register).toHaveBeenCalledWith(
        registerDto,
        mockSuperadmin,
      );
    });

    it('should register a user with minimal required fields', async () => {
      const registerDto: RegisterDto = {
        email: 'minimal@example.com',
        password: 'password123',
        fullName: 'Minimal User',
        role: Role.BUYER,
      };

      const expectedResult: UserEntity = {
        id: 2,
        email: 'minimal@example.com',
        role: Role.BUYER, // Default role
        password: 'mockedHashedPassword',
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date),
        verified: false,
      };

      const mockRequest = {
        user: mockSuperadmin,
      };

      jest.spyOn(mockAuthService, 'register').mockResolvedValue(expectedResult);

      const result = await authController.register(registerDto, mockRequest);
      expect(result).toEqual(expectedResult);
      expect(mockAuthService.register).toHaveBeenCalledWith(
        registerDto,
        mockSuperadmin,
      );
    });
  });

  describe('login', () => {
    it('should login a user', async () => {
      const loginDto: LoginDto = {
        email: 'test@example.com',
        password: 'password123',
      };

      const expectedResult = {
        accessToken: 'token',
        refreshToken: 'refresh_token',
        user: { id: 1, email: 'test@example.com', role: Role.BUYER },
      };
      jest.spyOn(mockAuthService, 'login').mockResolvedValue(expectedResult);

      const result = await authController.login(loginDto);
      expect(result).toEqual(expectedResult);
      expect(mockAuthService.login).toHaveBeenCalledWith(loginDto);
    });

    it('should throw an unauthorized exception for incorrect login', async () => {
      const loginDto: LoginDto = {
        email: 'wrong@example.com',
        password: 'wrongpassword',
      };

      jest
        .spyOn(mockAuthService, 'login')
        .mockRejectedValue(new UnauthorizedException('Invalid credentials'));

      await expect(authController.login(loginDto)).rejects.toThrow(
        UnauthorizedException,
      );
      expect(mockAuthService.login).toHaveBeenCalledWith(loginDto);
    });
  });

  describe('verifyEmail', () => {
    it('should verify user email', async () => {
      const verifyEmailDto: VerifyEmailDto = {
        email: 'test@example.com',
        token: 'verification-token',
      };

      const expectedResult: VerificationEntity = {
        token: 'verification-token',
        expiresAt: new Date(),
        isVerified: true,
      };
      jest
        .spyOn(mockAuthService, 'verifyEmail')
        .mockResolvedValue(expectedResult);

      const result = await authController.verifyEmail(verifyEmailDto);
      expect(result).toEqual(expectedResult);
      expect(mockAuthService.verifyEmail).toHaveBeenCalledWith(verifyEmailDto);
    });

    it('should throw an error for invalid email verification', async () => {
      const verifyEmailDto: VerifyEmailDto = {
        email: 'test@example.com',
        token: 'invalid-token',
      };

      jest
        .spyOn(mockAuthService, 'verifyEmail')
        .mockRejectedValue(
          new BadRequestException('Invalid verification token'),
        );

      await expect(authController.verifyEmail(verifyEmailDto)).rejects.toThrow(
        BadRequestException,
      );
      expect(mockAuthService.verifyEmail).toHaveBeenCalledWith(verifyEmailDto);
    });

    it('should handle already verified email', async () => {
      const verifyEmailDto: VerifyEmailDto = {
        email: 'already-verified@example.com',
        token: 'verification-token',
      };

      const expectedResult: VerificationEntity = {
        token: 'verification-token',
        expiresAt: new Date(),
        isVerified: true,
      };

      jest.spyOn(mockAuthService, 'verifyEmail').mockResolvedValue({
        ...expectedResult,
        alreadyVerified: true,
      });

      const result = await authController.verifyEmail(verifyEmailDto);
      expect(result).toEqual(expect.objectContaining(expectedResult));
      expect(mockAuthService.verifyEmail).toHaveBeenCalledWith(verifyEmailDto);
    });
  });

  describe('resendVerificationEmail', () => {
    it('should resend verification email', async () => {
      const email = 'test@example.com';

      jest
        .spyOn(mockAuthService, 'resendVerificationEmail')
        .mockResolvedValue(undefined);

      const result = await authController.resendVerificationEmail(email);
      expect(result).toBeUndefined();
      expect(mockAuthService.resendVerificationEmail).toHaveBeenCalledWith(
        email,
      );
    });

    it('should throw an error when resending verification for non-existent user', async () => {
      const email = 'nonexistent@example.com';

      jest
        .spyOn(mockAuthService, 'resendVerificationEmail')
        .mockRejectedValue(new NotFoundException('User not found'));

      await expect(
        authController.resendVerificationEmail(email),
      ).rejects.toThrow(NotFoundException);
      expect(mockAuthService.resendVerificationEmail).toHaveBeenCalledWith(
        email,
      );
    });

    it('should handle resending verification for already verified user', async () => {
      const email = 'verified@example.com';

      jest
        .spyOn(mockAuthService, 'resendVerificationEmail')
        .mockRejectedValue(new BadRequestException('User already verified'));

      await expect(
        authController.resendVerificationEmail(email),
      ).rejects.toThrow(BadRequestException);
      expect(mockAuthService.resendVerificationEmail).toHaveBeenCalledWith(
        email,
      );
    });
  });

  describe('getProfile', () => {
    it('should retrieve user profile', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com',
        role: Role.BUYER,
      };

      const mockRequest = {
        user: mockUser,
      };

      const result = await authController.getProfile(mockRequest);
      expect(result).toEqual(mockUser);
    });
  });
});
