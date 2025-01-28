import {
  Body,
  Controller,
  Delete,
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
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.SUPERADMIN)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('/loan')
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
  statusUpdate(
    @Req() req,
    @Param('loanId') loanId: number,
    @Body('status') status: status,
  ) {
    return this.adminService.statusUpdate(+loanId, status);
  }

  @Delete('/loan/:loanId')
  deleteLoan(@Param('loanId') loanId: number) {
    return this.adminService.deleteLoan(+loanId);
  }

  @Put('/userole/:userId')
  roleUpdate(
    @Req() req,
    @Param('userId') userId: number,
    @Body('role') role: Role,
  ) {
    return this.adminService.userstatus(+userId, role);
  }

  @Get('/user')
  allUser(@Query() query, @Req() req) {
    const userId = req.user.id;
    const { page, limit } = query;
    return this.adminService.allUser(+page, +limit, +userId);
  }

  @Delete('/user/:userId')
  deleteUser(@Param('userId') userId: number) {
    return this.adminService.deleteUser(+userId);
  }

  @Get('/invester')
  findAllInvester(@Query() query) {
    // eslint-disable-next-line prefer-const
    let { page, limit, planName, status } = query;
    page = page ? page : 1;
    limit = limit ? limit : 10;
    return this.adminService.allInvester(+page, +limit, planName, status);
  }

  @Get('/invester/:investerId')
  findInvester(@Param('investerId') investerId: number) {
    return this.adminService.findInvester(+investerId);
  }

  @Get('/oportunity')
  oportunity() {
    return this.adminService.oportunity();
  }

  @Put('/invester/:investerId')
  updateInvester(@Param('investerId') investerId: number, @Body() body: any) {
    return this.adminService.updateInvester(+investerId, body);
  }

  @Delete('/invester/:investerId')
  deleteInvester(@Param('investerId') investerId: number) {
    return this.adminService.deleteInvester(+investerId);
  }

  @Get('log')
  async logVisit(@Req() req) {
    const ip =
      req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
    const userAgent = req.headers['user-agent'] || 'unknown';

    return await this.adminService.logVisit(ip as string, userAgent);
  }

  @Get('count')
  async getTotalVisits() {
    const count = await this.adminService.getTotalVisits();
    return { totalVisits: count };
  }

  @Get('device')
  async getVisitStats() {
    const stats = await this.adminService.getVisitStats();
    return stats;
  }
}
