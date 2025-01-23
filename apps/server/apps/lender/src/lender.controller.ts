import {
  Body,
  Controller,
  Param,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { LenderService } from './lender.service';
import { CreateLoanDto } from './dto/createLoan.dto';
import { JwtAuthGuard } from 'apps/auth/src/guards/jwt-auth-guard';
import { UpdateLoanDto } from './dto/updateLoan.dto';

@Controller('loans')
export class LenderController {
  constructor(private readonly lenderService: LenderService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createLoanDto: CreateLoanDto, @Req() req) {
    const userId = req.user.id;
    return this.lenderService.create(userId, createLoanDto);
  }

  @Put(':loanId')
  @UseGuards(JwtAuthGuard)
  update(
    @Body() updateLoanDto: UpdateLoanDto,
    @Req() req,
    @Param('loanId') loanId: number,
  ) {
    const userId = req.user.id;
    return this.lenderService.update(userId, +loanId, updateLoanDto);
  }
}
