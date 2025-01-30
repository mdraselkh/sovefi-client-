import { PrismaService } from '@app/prisma';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateInvestorDto } from './dto/createInvester.dto';
import { UpdateInvesterDto } from './dto/updateInvester.dto';
import { status } from '@prisma/client';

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

  async findAll(
    page: number = 1,
    limit: number = 10,
    userId: number,
    status?: status,
    search?: string,
    date?: string,
  ) {
    try {
      let startDate: Date | undefined;
      let endDate: Date | undefined;
      if (date) {
        startDate = new Date(date);
        endDate = new Date(date);
        endDate.setDate(endDate.getDate() + 1);
      }
      const skip = (page - 1) * limit;
      const investers = await this.Prisma.invester.findMany({
        skip,
        where: {
          userId,
          status: status || undefined,
          fullName: { contains: search, mode: 'insensitive' },
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
        },
        take: limit,
        orderBy: { createdAt: 'desc' },
      });
      const totalCount = await this.Prisma.invester.count({
        where: {
          userId,
          status: status || undefined,
          fullName: { contains: search, mode: 'insensitive' },
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
        },
      });

      return {
        investers,
        totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
      };
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to get all invester',
      );
    }
  }

  async findOne(userId: number, investerId: number) {
    try {
      const invester = await this.Prisma.invester.findUnique({
        where: { id: investerId, userId },
      });
      if (!invester) {
        throw new NotFoundException('invester not found');
      }
      return invester;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to fetch invester',
      );
    }
  }

  async delete(userId: number, investerId: number) {
    try {
      const exist = await this.Prisma.invester.findFirst({
        where: { id: investerId, userId },
      });
      if (!exist) {
        throw new NotFoundException('invester not found');
      }
      await this.Prisma.invester.delete({
        where: { id: investerId, userId },
      });
      return 'Successfully Delete invester';
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to delete invester',
      );
    }
  }
}
