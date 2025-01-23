import { PartialType } from '@nestjs/swagger';
import { CreateLoanDto } from './createLoan.dto';

export class UpdateLoanDto extends PartialType(CreateLoanDto) {}
