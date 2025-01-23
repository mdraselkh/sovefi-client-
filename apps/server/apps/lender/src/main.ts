import { NestFactory } from '@nestjs/core';
import { LenderModule } from './lender.module';

async function bootstrap() {
  const app = await NestFactory.create(LenderModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
