import { Module } from '@nestjs/common';
import { InvesterController } from './invester.controller';
import { InvesterService } from './invester.service';

@Module({
  imports: [],
  controllers: [InvesterController],
  providers: [InvesterService],
})
export class InvesterModule {}
