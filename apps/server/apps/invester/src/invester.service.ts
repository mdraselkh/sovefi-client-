import { PrismaService } from '@app/prisma';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateInvestorDto } from './dto/createInvester.dto';
import { UpdateInvesterDto } from './dto/updateInvester.dto';

@Injectable()
export class InvesterService {
  constructor(private readonly Prisma: PrismaService) {}
  async create(body: CreateInvestorDto, userId: number) {
    try {
      return await this.Prisma.invester.create({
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

  async update(investerId: number, userId: number, body: UpdateInvesterDto) {
    try {
      const exist = await this.Prisma.invester.findFirst({
        where: { id: investerId, userId },
      });
      if (!exist) {
        throw new NotFoundException('invester not found');
      }
      await this.Prisma.invester.update({
        where: { id: investerId, userId },
        data: {
          ...body,
          status: 'Pending',
        },
      });
      return 'Successfully Update invester';
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to update invester',
      );
    }
  }
}
