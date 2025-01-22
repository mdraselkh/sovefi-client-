import { NestFactory } from '@nestjs/core';
import { AuthModule } from './auth.module';
import { ValidationPipe } from '@nestjs/common';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  console.log('🚀 Initializing Auth Microservice');

  try {
    const app = await NestFactory.createMicroservice<MicroserviceOptions>(
      AuthModule,
      {
        transport: Transport.TCP,
        options: {
          host: 'localhost',
          port: 4008, // Unique port for this microservice
        },
      },
    );

    // Global validation pipe
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      }),
    );

    await app.listen();
    console.log('✅ Auth Microservice Started Successfully');
    console.log('🌐 Listening on localhost:4008');
  } catch (error) {
    console.error('❌ Failed to Start Auth Microservice:', error);
    process.exit(1);
  }
}

bootstrap();
