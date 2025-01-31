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

@Controller('loans')
@UseGuards(JwtAuthGuard)
export class LenderController {
  constructor(private readonly lenderService: LenderService) {}

  @Post()
  create(@Body() createLoanDto: CreateLoanDto, @Req() req) {
    const userId = req.user.id;
    return this.lenderService.create(userId, createLoanDto);
  }

  @Put(':loanId')
  update(
    @Body() updateLoanDto: UpdateLoanDto,
    @Req() req,
    @Param('loanId') loanId: number,
  ) {
    const userId = req.user.id;
    return this.lenderService.update(userId, +loanId, updateLoanDto);
  }

  @Get()
  findAll(@Req() req, @Query() query) {
    console.log(query);
    const { page, limit, search, date, status } = query;
    const userId = req.user.id;
    return this.lenderService.findAll(
      +userId,
      Number(page),
      Number(limit),
      search,
      date,
      status,
    );
  }

  @Delete(':loanId')
  remove(@Req() req, @Param('loanId') loanId: number) {
    const userId = req.user.id;
    return this.lenderService.delete(userId, +loanId);
  }

  @Get('single/:loanId')
  findOne(@Req() req, @Param('loanId') loanId: number) {
    const userId = req.user.id;
    return this.lenderService.findOne(userId, +loanId);
  }
}
