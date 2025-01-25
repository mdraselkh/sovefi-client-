import { Injectable } from '@nestjs/common';

@Injectable()
export class InvesterService {
  getHello(): string {
    return 'Hello World!';
  }
}
