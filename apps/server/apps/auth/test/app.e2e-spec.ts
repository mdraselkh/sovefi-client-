import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AuthModule } from './../src/auth.module';
import { PrismaModule } from '../../../libs/prisma/prisma.module';
import { PrismaService } from '../../../libs/prisma/prisma.service';
import { ConfigModule } from '@nestjs/config';
import { Role } from '@prisma/client';

describe('AuthController (e2e)', () => {
  let app: INestApplication;
  let prismaService: PrismaService;

  // Test user credentials
  const testUser = {
    email: `test_${Date.now()}@example.com`,
    password: 'TestPassword123!',
    firstName: 'E2E Test',
    lastName: 'User',
    role: Role.SELLER,
  };

  const adminUser = {
    email: `admin_${Date.now()}@example.com`,
    password: 'AdminPassword123!',
    firstName: 'E2E Admin',
    lastName: 'User',
    role: Role.ADMIN,
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          envFilePath: ['.env.test', '.env'],
        }),
        AuthModule,
        PrismaModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();

    // Add global validation pipe
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    // Get Prisma service
    prismaService = app.get(PrismaService);

    await app.init();
  });

  afterAll(async () => {
    // Clean up test users
    await prismaService.user.deleteMany({
      where: {
        OR: [{ email: testUser.email }, { email: adminUser.email }],
      },
    });
    await app.close();
  });

  describe('User Registration Flow', () => {
    it('should register a new user successfully', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.email).toBe(testUser.email);
    });

    it('should prevent registering with an existing email', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(400);

      expect(response.body.message).toContain('Email already exists');
    });

    it('should validate registration input', async () => {
      const invalidUser = {
        email: 'invalid-email',
        password: 'short',
        firstName: '',
        lastName: '',
      };

      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .send(invalidUser)
        .expect(400);

      expect(response.body.message).toBeInstanceOf(Array);
    });
  });

  describe('Email Verification Process', () => {
    let verificationToken: string;

    beforeAll(async () => {
      // Retrieve verification token for test user
      const user = await prismaService.user.findUnique({
        where: { email: testUser.email },
      });

      verificationToken = user?.verificationToken || '';
    });

    it('should verify email with correct token', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/verify-email')
        .send({
          email: testUser.email,
          token: verificationToken,
        })
        .expect(200);

      expect(response.body).toHaveProperty('verified', true);
    });

    it('should handle invalid verification token', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/verify-email')
        .send({
          email: testUser.email,
          token: 'invalid_token',
        })
        .expect(400);

      expect(response.body.message).toContain('Invalid verification token');
    });

    it('should resend verification email', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/resend-verification')
        .send({ email: testUser.email })
        .expect(200);

      expect(response.body).toHaveProperty('message');
    });
  });

  describe('Authentication Scenarios', () => {
    let accessToken: string;

    it('should login successfully with verified credentials', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: testUser.email,
          password: testUser.password,
        })
        .expect(200);

      // Verify the exact structure of your login response
      expect(response.body).toHaveProperty('access_token');
      accessToken = response.body.access_token;
    });

    it('should prevent login with unverified email', async () => {
      // You might need to modify this based on your exact implementation
      const unverifiedUser = {
        email: `unverified_${Date.now()}@example.com`,
        password: 'TestPassword123!',
        firstName: 'Unverified',
        lastName: 'User',
      };

      // Register unverified user
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(unverifiedUser)
        .expect(201);

      // Attempt login without verification
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: unverifiedUser.email,
          password: unverifiedUser.password,
        })
        .expect(403);

      expect(response.body.message).toContain('Email not verified');
    });

    it('should get user profile with valid token', async () => {
      const response = await request(app.getHttpServer())
        .get('/auth/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body).toHaveProperty('email', testUser.email);
    });

    it('should reject login with incorrect credentials', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: testUser.email,
          password: 'wrongpassword',
        })
        .expect(401);

      expect(response.body.message).toContain('Invalid credentials');
    });
  });

  describe('Role-based Access Control', () => {
    let adminAccessToken: string;
    let superadminAccessToken: string;

    // Predefined superadmin credentials for testing
    const superadminUser = {
      email: 'superadmin@onlinestaff.net',
      password: 'SuperAdminPassword123!',
      fullName: 'Super Admin',
      role: 'SUPERADMIN',
    };

    beforeAll(async () => {
      // First, ensure superadmin exists or create one
      try {
        await request(app.getHttpServer())
          .post('/auth/register')
          .send(superadminUser)
          .expect(201);
      } catch (error) {
        if (error.response.status !== 409) {
          throw error;
        }
      }

      // Login as superadmin
      const superadminLoginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: superadminUser.email,
          password: superadminUser.password,
        })
        .expect(200);

      superadminAccessToken = superadminLoginResponse.body.access_token;

      const registerAdminResponse = await request(app.getHttpServer())
        .post('/auth/register')
        .set('Authorization', `Bearer ${superadminAccessToken}`)
        .send(adminUser)
        .expect(201); // This already checks the status code

      expect(registerAdminResponse.body).toBeDefined();
      expect(registerAdminResponse.body.id).toBeTruthy();
      // Verify admin email (if required by your implementation)
      const foundAdminUser = await prismaService.user.findUnique({
        where: { email: adminUser.email },
      });

      // Verify that the admin user was actually created
      expect(foundAdminUser).toBeTruthy();

      // Login as admin
      const adminLoginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: adminUser.email,
          password: adminUser.password,
        })
        .expect(200);

      adminAccessToken = adminLoginResponse.body.access_token;
    });

    it('should prevent non-superadmin from creating an admin user', async () => {
      // Create a test user first
      const testUser = {
        email: `test_${Date.now()}@example.com`,
        password: 'TestPassword123!',
        fullName: 'Test User',
        role: 'BUYER',
      };

      // Register test user
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(testUser)
        .expect(201);

      // Login as test user
      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({
          email: testUser.email,
          password: testUser.password,
        })
        .expect(200);

      const testUserToken = loginResponse.body.access_token;

      // Try to create an admin user as a non-superadmin
      const newAdminUser = {
        email: `newadmin_${Date.now()}@example.com`,
        password: 'NewAdminPassword123!',
        fullName: 'New Admin User',
        role: 'ADMIN',
      };

      const response = await request(app.getHttpServer())
        .post('/auth/register')
        .set('Authorization', `Bearer ${testUserToken}`)
        .send(newAdminUser)
        .expect(403);

      expect(response.body.message).toContain(
        'Only superadmin can create admin users',
      );
    });

    it('should allow admin access to protected routes', async () => {
      const profileResponse = await request(app.getHttpServer())
        .get('/auth/profile')
        .set('Authorization', `Bearer ${adminAccessToken}`)
        .expect(200);

      expect(profileResponse.body).toHaveProperty('email', adminUser.email);
    });
  });
});
