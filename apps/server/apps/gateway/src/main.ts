import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './common/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS
  app.enableCors({
    origin: '*', // Allow requests from all origins
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allowed HTTP methods
    credentials: true, // Allow cookies or credentials
  });

  app.useGlobalInterceptors(new ResponseInterceptor());
  const port = process.env.PORT ?? 5000;
  await app.listen(port);
  console.log(`Application is running on: ${port}`);
}
bootstrap();
