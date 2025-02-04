import { PrismaService } from '@app/prisma';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Role, status } from '@prisma/client';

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

  async loanCount(days?: number) {
    try {
      const today = new Date();
      const startDate = new Date();
      startDate.setDate(today.getDate() - (days ?? 7)); // Default to last 7 days if no input

      const loans = await this.prisma.loan.groupBy({
        by: ['createdAt'],
        where: {
          createdAt: {
            gte: startDate,
            lte: today,
          },
        },
        _count: {
          id: true, // Count loans by ID
        },
        orderBy: {
          createdAt: 'asc',
        },
      });

      // Format response
      const labels: string[] = [];
      const data: number[] = [];

      for (let i = 0; i < (days ?? 7); i++) {
        const date = new Date();
        date.setDate(today.getDate() - i);
        const dateString = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD

        labels.unshift(dateString);
        const loanEntry = loans.find(
          (loan) => loan.createdAt.toISOString().split('T')[0] === dateString,
        );
        data.unshift(loanEntry ? loanEntry._count.id : 0);
      }

      return {
        day: {
          labels,
          data,
        },
      };
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to count loans',
      );
    }
  }

  async findAllLoanForAdmin(
    page: number = 1,
    limit: number = 10,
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

      const [loans, totalCount] = await Promise.all([
        this.prisma.loan.findMany({
          skip,
          take: limit,
          where: {
            status: status ? status : undefined,
            personalInfo: {
              fullName: { contains: search, mode: 'insensitive' },
            },
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
          },
          include: {
            personalInfo: true,
            securityInfo: true,
          },
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.loan.count({
          where: {
            status: status ? status : undefined,
            personalInfo: {
              fullName: { contains: search, mode: 'insensitive' },
            },
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
          },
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
      const date = new Date();
      const user = await this.prisma.user.update({
        where: { id: userId },
        data: { role, verify: true, verifiedAt: date },
      });
      return user;
    } catch (error) {
      throw new BadRequestException(
        error?.meta?.cause || error?.message || 'Failed to update user',
      );
    }
  }

  async allUser(
    page: number = 1,
    limit: number = 10,
    userId: number,
    search?: string,
    date?: string,
    role?: Role,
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
      const [users, totalCount] = await Promise.all([
        this.prisma.user.findMany({
          skip,
          where: {
            id: { not: userId },
            fullName: { contains: search, mode: 'insensitive' },
            verifiedAt: {
              gte: startDate,
              lte: endDate,
            },
            role: role || undefined,
          },
          take: limit,
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.user.count({
          where: {
            id: { not: userId },
            fullName: { contains: search, mode: 'insensitive' },
            verifiedAt: {
              gte: startDate,
              lte: endDate,
            },
            role: role || undefined,
          },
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
    search?: string,
    date?: string,
  ) {
    try {
      const skip = (page - 1) * limit;

      let startDate: Date | undefined;
      let endDate: Date | undefined;

      if (date) {
        startDate = new Date(date);
        endDate = new Date(date);
        endDate.setDate(endDate.getDate() + 1); // Set end of the day for the given date
      }

      const [invester, totalCount] = await Promise.all([
        this.prisma.invester.findMany({
          skip,
          where: {
            planName: planName || undefined,
            status: status || undefined,
            fullName: search
              ? {
                  contains: search,
                  mode: 'insensitive',
                }
              : undefined,
            createdAt: {
              gte: startDate, // Start of the day
              lte: endDate, // End of the day
            },
          },
          take: limit,
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.invester.count({
          where: {
            planName: planName || undefined,
            status: status || undefined,
            fullName: search
              ? {
                  contains: search,
                  mode: 'insensitive',
                }
              : undefined,
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
          },
        }),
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

  async getTotalVisits(): Promise<number> {
    return this.prisma.visit.count();
  }

  async getVisitStats(days: number = 1) {
    const now = new Date();

    // Helper function to generate the date range
    const date = new Date();
    date.setDate(now.getDate() - days);

    // Fetch counts for different time ranges
    const [lastDayDesktop, lastDaysMobile, lastDaysTablet] = await Promise.all([
      this.prisma.visit.count({
        where: { visitedAt: { gte: date }, deviceType: 'desktop' },
      }),
      this.prisma.visit.count({
        where: { visitedAt: { gte: date }, deviceType: 'mobile' },
      }),
      this.prisma.visit.count({
        where: { visitedAt: { gte: date }, deviceType: 'tablet' },
      }),
    ]);

    return {
      lastDayDesktop,
      lastDaysMobile,
      lastDaysTablet,
    };
  }
}
