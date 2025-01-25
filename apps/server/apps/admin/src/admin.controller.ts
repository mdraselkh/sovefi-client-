import {
  Body,
  Controller,
  Get,
  Param,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from 'apps/auth/src/guards/jwt-auth-guard';
import { RolesGuard } from 'apps/auth/src/roles.guard';
import { Role, status } from '@prisma/client';
import { Roles } from 'apps/auth/src/roles.decorator';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('/loan')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  findAllAdmin(@Query() query) {
    const { page, limit, status } = query;
    console.log(query);
    return this.adminService.findAllLoanForAdmin(
      Number(page),
      Number(limit),
      status,
    );
  }

  @Put('/loanstatus/:loanId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  statusUpdate(
    @Req() req,
    @Param('loanId') loanId: number,
    @Body('status') status: status,
  ) {
    const userId = req.user.id;
    return this.adminService.statusUpdate(userId, +loanId, status);
  }
}
