import { Controller, Get } from '@nestjs/common';
import { InvesterService } from './invester.service';

@Controller()
export class InvesterController {
  constructor(private readonly investerService: InvesterService) {}

  @Get()
  getHello(): string {
    return this.investerService.getHello();
  }
}
