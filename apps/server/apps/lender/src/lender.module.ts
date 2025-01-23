import { Module } from '@nestjs/common';
import { LenderController } from './lender.controller';
import { LenderService } from './lender.service';
import { PrismaModule } from '@app/prisma';

@Module({
  imports: [PrismaModule],
  controllers: [LenderController],
  providers: [LenderService],
})
export class LenderModule {}
