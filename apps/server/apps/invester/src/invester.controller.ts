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
import { InvesterService } from './invester.service';
import { JwtAuthGuard } from 'apps/auth/src/guards/jwt-auth-guard';
import { CreateInvestorDto } from './dto/createInvester.dto';
import { UpdateInvesterDto } from './dto/updateInvester.dto';

@Controller('invester')
@UseGuards(JwtAuthGuard)
export class InvesterController {
  constructor(private readonly investerService: InvesterService) {}

  @Post()
  create(@Body() body: CreateInvestorDto, @Req() req) {
    const userId = req.user.id;
    return this.investerService.create(body, +userId);
  }

  @Put('/:investerId')
  update(
    @Body() body: UpdateInvesterDto,
    @Req() req,
    @Param('investerId') investerId: number,
  ) {
    const userId = req.user.id;
    return this.investerService.update(+investerId, +userId, body);
  }

  @Get()
  findAll(@Req() req, @Query() query) {
    const userId = req.user.id;
    const { page, limit, search, date, status } = query;
    return this.investerService.findAll(
      +page,
      +limit,
      +userId,
      status,
      search,
      date,
    );
  }

  @Get('/:investerId')
  findOne(@Req() req, @Param('investerId') investerId: number) {
    const userId = req.user.id;
    return this.investerService.findOne(+userId, +investerId);
  }

  @Delete('/:investerId')
  delete(@Req() req, @Param('investerId') investerId: number) {
    const userId = req.user.id;
    return this.investerService.delete(+userId, +investerId);
  }
}
