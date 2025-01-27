import { PartialType } from '@nestjs/swagger';
import { CreateInvestorDto } from './createInvester.dto';

export class UpdateInvesterDto extends PartialType(CreateInvestorDto) {}
