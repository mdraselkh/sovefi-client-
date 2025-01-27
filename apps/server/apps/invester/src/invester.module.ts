import { Module } from '@nestjs/common';
import { InvesterController } from './invester.controller';
import { InvesterService } from './invester.service';
import { PrismaModule } from '@app/prisma';

@Module({
  imports: [PrismaModule],
  controllers: [InvesterController],
  providers: [InvesterService],
})
export class InvesterModule {}
