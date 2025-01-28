import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AdminModule } from 'apps/admin/src/admin.module';
import { AuthModule } from 'apps/auth/src/auth.module';
import { InvesterModule } from 'apps/invester/src/invester.module';
import { LenderModule } from 'apps/lender/src/lender.module';
import { LastActiveMiddleware } from 'apps/auth/src/lastActive.middleware';
@Module({
  imports: [AuthModule, LenderModule, InvesterModule, AdminModule],
  controllers: [],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LastActiveMiddleware).forRoutes('*'); // Track all API requests
  }
}
