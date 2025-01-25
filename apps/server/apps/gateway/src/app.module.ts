import { Module } from '@nestjs/common';
import { AdminModule } from 'apps/admin/src/admin.module';
import { AuthModule } from 'apps/auth/src/auth.module';
import { InvesterModule } from 'apps/invester/src/invester.module';
import { LenderModule } from 'apps/lender/src/lender.module';

@Module({
  imports: [AuthModule, LenderModule, InvesterModule, AdminModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
