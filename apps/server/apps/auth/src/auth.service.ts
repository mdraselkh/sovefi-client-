import { PrismaService } from '@app/prisma';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}
  async create(user: any) {
    return await this.prisma.user.create({
      data: {
        email: user.email,
        name: user.name,
      },
    });
  }
}
