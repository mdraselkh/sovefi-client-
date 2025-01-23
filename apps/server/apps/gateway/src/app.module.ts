import { Module } from '@nestjs/common';
import { AuthModule } from 'apps/auth/src/auth.module';
import { LenderModule } from 'apps/lender/src/lender.module';

@Module({
  imports: [AuthModule, LenderModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
