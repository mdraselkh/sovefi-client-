import { PrismaService } from '@app/prisma';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Role, status } from '@prisma/client';
import { UAParser } from 'ua-parser-js';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}
  async statusUpdate(loanId: number, status: status) {
    try {
      const existingLoan = await this.prisma.loan.findUnique({
        where: { id: loanId },
      });
      if (!existingLoan) {
        throw new BadRequestException('Loan not found');
      }
      const updatedLoan = await this.prisma.loan.update({
        where: { id: loanId },
        data: { status },
      });
      return updatedLoan;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to update loan',
      );
    }
  }

  async findAllLoanForAdmin(
    page: number = 1,
    limit: number = 10,
    status?: status,
  ) {
    try {
      const skip = (page - 1) * limit;

      const [loans, totalCount] = await Promise.all([
        this.prisma.loan.findMany({
          skip,
          take: limit,
          where: {
            status: status ? status : undefined,
          },
          include: {
            personalInfo: true,
            securityInfo: true,
          },
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.loan.count({
          where: { status: status ? status : undefined },
        }), // Total count for pagination metadata
      ]);

      return {
        loans,
        totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
      };
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to fetch loans',
      );
    }
  }

  async deleteLoan(loanId: number) {
    try {
      await this.prisma.personalInformation.deleteMany({
        where: { loanId },
      });
      await this.prisma.securityInfo.deleteMany({
        where: { loanId },
      });
      const deletedLoan = await this.prisma.loan.delete({
        where: { id: loanId },
      });
      return deletedLoan;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to delete loan',
      );
    }
  }

  async userstatus(userId: number, role: Role) {
    try {
      const user = await this.prisma.user.update({
        where: { id: userId },
        data: { role, verify: true },
      });
      return user;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to update user',
      );
    }
  }

  async allUser(page: number = 1, limit: number = 10, userId: number) {
    try {
      const skip = (page - 1) * limit;
      const [users, totalCount] = await Promise.all([
        this.prisma.user.findMany({
          skip,
          where: { id: { not: userId } },
          take: limit,
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.user.count({
          where: { id: { not: userId } },
        }), // Total count for pagination metadata
      ]);

      return {
        users,
        totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
      };
    } catch (error) {
      console.log(error);
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to fetch all user',
      );
    }
  }

  async deleteUser(userId: number) {
    try {
      const deletedUser = await this.prisma.user.delete({
        where: { id: userId },
      });
      return deletedUser;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to delete user',
      );
    }
  }

  async allInvester(
    page: number = 1,
    limit: number = 10,
    planName?: string,
    status?: status,
  ) {
    try {
      const skip = (page - 1) * limit;
      const [invester, totalCount] = await Promise.all([
        this.prisma.invester.findMany({
          skip,
          where: {
            planName: planName ? planName : undefined,
            status: status ? status : undefined,
          },
          take: limit,

          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.invester.count({
          where: {
            planName: planName ? planName : undefined,
            status: status ? status : undefined,
          },
        }), // Total count for pagination metadata
      ]);

      return {
        invester,
        totalCount,
        currentPage: page,
        totalPages: Math.ceil(totalCount / limit),
      };
    } catch (error) {
      console.log(error);
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to fetch all invester',
      );
    }
  }

  async findInvester(investerId: number) {
    try {
      const invester = await this.prisma.invester.findUnique({
        where: { id: investerId },
      });
      if (!invester) {
        throw new NotFoundException('Invester not found');
      }
      return invester;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to find invester',
      );
    }
  }

  async oportunity() {
    try {
      const total = await this.prisma.invester.aggregate({
        _sum: {
          price: true,
        },
      });

      return { totalPrice: total._sum.price || 0 }; // Ensure fallback to 0 if no data
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause ||
          error?.message ||
          'Failed to calculate total price',
      );
    }
  }

  async updateInvester(investerId: number, body: any) {
    try {
      const updatedInvester = await this.prisma.invester.update({
        where: { id: investerId },
        data: {
          ...body,
        },
      });
      return updatedInvester;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to update invester',
      );
    }
  }

  async deleteInvester(investerId: number) {
    try {
      const deletedInvester = await this.prisma.invester.delete({
        where: { id: investerId },
      });
      return deletedInvester;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to delete invester',
      );
    }
  }

  async logVisit(ip: string, userAgent: string) {
    try {
      const parser = new UAParser(userAgent);
      const deviceType = parser.getDevice().type || 'desktop';
      console.log(parser.getDevice());
      const exists = await this.prisma.visit.findMany({
        where: { ip },
      });
      if (exists) {
        return null;
      }
      return this.prisma.visit.create({
        data: { ip, userAgent, deviceType },
      });
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to log visit',
      );
    }
  }

  async getTotalVisits(): Promise<number> {
    return this.prisma.visit.count();
  }

  async getVisitStats() {
    const mobileCount = await this.prisma.visit.count({
      where: { deviceType: 'mobile' },
    });
    const tabletCount = await this.prisma.visit.count({
      where: { deviceType: 'tablet' },
    });
    const desktopCount = await this.prisma.visit.count({
      where: { deviceType: 'desktop' },
    });

    return { mobile: mobileCount, tablet: tabletCount, desktop: desktopCount };
  }
}
