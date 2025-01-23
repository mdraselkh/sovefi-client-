import { PrismaService } from '@app/prisma';
import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateLoanDto } from './dto/createLoan.dto';
import { UpdateLoanDto } from './dto/updateLoan.dto';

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
      throw new BadRequestException(error.message);
    }
  }
}
