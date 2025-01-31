import { PrismaService } from '@app/prisma';
import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateLoanDto } from './dto/createLoan.dto';
import { UpdateLoanDto } from './dto/updateLoan.dto';
import { status } from '@prisma/client';

@Injectable()
export class LenderService {
  constructor(private readonly prisma: PrismaService) {}
  async create(userId: number, CreateLoanDto: CreateLoanDto) {
    try {
      const { personalInfo, securityInfo, ...loan } = CreateLoanDto;
      const createdLoan = await this.prisma.loan.create({
        data: {
          ...loan,
          userId,
          personalInfo: {
            create: personalInfo,
          },
          securityInfo: {
            create: securityInfo,
          },
        },
      });
      return createdLoan;
    } catch (error) {
      console.log(error.message);
      throw new BadRequestException(
        error?.mete?.cause || error?.message || 'Failed to create loan',
      );
    }
  }

  async update(userId: number, loanId: number, updateLoanDto: UpdateLoanDto) {
    try {
      const { personalInfo, securityInfo, ...loan } = updateLoanDto;

      const existingLoan = await this.prisma.loan.findUnique({
        where: { id: loanId, userId },
      });
      if (!existingLoan) {
        throw new BadRequestException('Loan not found');
      }

      const updatedLoan = await this.prisma.loan.update({
        where: { id: loanId, userId },
        data: {
          ...loan,
          status: status.Pending,
          personalInfo: personalInfo
            ? {
                upsert: {
                  where: { loanId }, // Assuming loanId is unique for personalInfo
                  create: personalInfo,
                  update: personalInfo,
                },
              }
            : undefined,
          securityInfo: securityInfo
            ? {
                upsert: {
                  where: { loanId }, // Assuming loanId is unique for securityInfo
                  create: securityInfo,
                  update: securityInfo,
                },
              }
            : undefined,
        },
      });

      return updatedLoan;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to update loan',
      );
    }
  }

  async findAll(
    userId: number,
    page: number = 1,
    limit: number = 100,
    search?: string,
    date?: string,
    status?: status,
  ) {
    try {
      // Validate and sanitize pagination inputs
      page = isNaN(page) || page < 1 ? 1 : page; // Ensure page is at least 1
      limit = isNaN(limit) || limit < 1 ? 10 : Math.min(limit, 100); // Ensure limit is at least 1 and capped at 100

      const skip = (page - 1) * limit;

      let startDate: Date | undefined;
      let endDate: Date | undefined;

      if (date) {
        startDate = new Date(date);
        endDate = new Date(date);
        endDate.setDate(endDate.getDate() + 1);
      }

      const [loans, totalItems] = await Promise.all([
        this.prisma.loan.findMany({
          skip,
          take: limit,
          orderBy: { createdAt: 'desc' },
          where: {
            userId,
            status: status || undefined,
            createdAt: { gte: startDate, lte: endDate },
            personalInfo: {
              fullName: { contains: search, mode: 'insensitive' },
            },
          },
          include: {
            personalInfo: true,
            securityInfo: true,
          },
        }),
        this.prisma.loan.count({
          where: {
            userId,
            createdAt: { gte: startDate, lte: endDate },
            personalInfo: {
              fullName: { contains: search, mode: 'insensitive' },
            },
            status: status || undefined,
          },
        }),
      ]);

      return {
        loans,
        totalCount: totalItems,
        currentPage: page,
        totalPages: Math.ceil(totalItems / limit),
        limit,
      };
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to fetch loans',
      );
    }
  }

  async findOne(userId: number, loanId: number) {
    try {
      const loan = await this.prisma.loan.findUnique({
        where: { id: loanId, userId },
        include: { personalInfo: true, securityInfo: true },
      });

      if (!loan) {
        throw new BadRequestException('Loan not found');
      }
      return loan;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to fetch loan',
      );
    }
  }

  async delete(userId: number, loanId: number) {
    try {
      const existingLoan = await this.prisma.loan.findUnique({
        where: { id: loanId, userId },
        include: { personalInfo: true, securityInfo: true },
      });

      if (!existingLoan) {
        throw new BadRequestException('Loan not found');
      }

      // Delete dependent rows
      await this.prisma.personalInformation.deleteMany({
        where: { loanId },
      });

      await this.prisma.securityInfo.deleteMany({
        where: { loanId },
      });

      // Delete the loan
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const deletedLoan = await this.prisma.loan.delete({
        where: { id: loanId, userId },
      });

      return 'Loan deleted successfully';
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to delete loan',
      );
    }
  }
}
