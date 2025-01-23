import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { LenderService } from './lender.service';
import { CreateLoanDto } from './dto/createLoan.dto';
import { JwtAuthGuard } from 'apps/auth/src/guards/jwt-auth-guard';
import { UpdateLoanDto } from './dto/updateLoan.dto';
import { status } from '@prisma/client';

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

  @Get('/status')
  @UseGuards(JwtAuthGuard)
  statusUpdate(
    @Req() req,
    @Query('loanId') loanId: number,
    @Query('status') status: status,
  ) {
    const userId = req.user.id;
    return this.lenderService.statusUpdate(userId, +loanId, status);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(@Req() req) {
    const userId = req.user.id;
    return this.lenderService.findAll(userId);
  }

  @Get(':loanId')
  @UseGuards(JwtAuthGuard)
  findOne(@Req() req, @Param('loanId') loanId: number) {
    const userId = req.user.id;
    return this.lenderService.findOne(userId, +loanId);
  }

  @Delete(':loanId')
  @UseGuards(JwtAuthGuard)
  remove(@Req() req, @Param('loanId') loanId: number) {
    const userId = req.user.id;
    return this.lenderService.delete(userId, +loanId);
  }
}
