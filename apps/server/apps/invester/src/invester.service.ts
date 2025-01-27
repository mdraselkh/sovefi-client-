import { PrismaService } from '@app/prisma';
import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateInvestorDto } from './dto/createInvester.dto';

@Injectable()
export class InvesterService {
  constructor(private readonly Prisma: PrismaService) {}
  create(body: CreateInvestorDto, userId: number) {
    try {
      return this.Prisma.invester.create({
        data: {
          ...body,
          status: 'Pending',
          userId,
        },
      });
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to create invester',
      );
    }
  }

  // update(investerId: number, userId: number, )
}
