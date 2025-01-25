import { NestFactory } from '@nestjs/core';
import { InvesterModule } from './invester.module';

async function bootstrap() {
  const app = await NestFactory.create(InvesterModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
