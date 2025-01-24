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
import { Role, status } from '@prisma/client';
import { RolesGuard } from 'apps/auth/src/roles.guard';
import { Roles } from 'apps/auth/src/roles.decorator';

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

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(@Req() req, @Query() query) {
    console.log(query);
    const { page, limit } = query;
    const userId = req.user.id;
    return this.lenderService.findAll(userId, Number(page), Number(limit));
  }

  @Delete(':loanId')
  @UseGuards(JwtAuthGuard)
  remove(@Req() req, @Param('loanId') loanId: number) {
    const userId = req.user.id;
    return this.lenderService.delete(userId, +loanId);
  }

  @Put('/status/:loanId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  statusUpdate(
    @Req() req,
    @Param('loanId') loanId: number,
    @Body('status') status: status,
  ) {
    const userId = req.user.id;
    return this.lenderService.statusUpdate(userId, +loanId, status);
  }

  @Get('/admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  findAllAdmin(@Query() query) {
    const { page, limit, status } = query;
    console.log(query);
    return this.lenderService.findAllLoanForAdmin(
      Number(page),
      Number(limit),
      status,
    );
  }

  @Get('single/:loanId')
  @UseGuards(JwtAuthGuard)
  findOne(@Req() req, @Param('loanId') loanId: number) {
    const userId = req.user.id;
    return this.lenderService.findOne(userId, +loanId);
  }
}
