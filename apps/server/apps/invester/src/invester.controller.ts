import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { InvesterService } from './invester.service';
import { JwtAuthGuard } from 'apps/auth/src/guards/jwt-auth-guard';
import { CreateInvestorDto } from './dto/createInvester.dto';

@Controller('invester')
@UseGuards(JwtAuthGuard)
export class InvesterController {
  constructor(private readonly investerService: InvesterService) {}

  @Post()
  create(@Body() body: CreateInvestorDto, @Req() req) {
    const userId = req.user.id;
    return this.investerService.create(body, +userId);
  }
}
