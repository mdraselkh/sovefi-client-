-- DropForeignKey
ALTER TABLE "invester" DROP CONSTRAINT "invester_userId_fkey";

-- DropForeignKey
ALTER TABLE "loan" DROP CONSTRAINT "loan_userId_fkey";

-- DropForeignKey
ALTER TABLE "loanInformation" DROP CONSTRAINT "loanInformation_loanId_fkey";

-- DropForeignKey
ALTER TABLE "securityInfo" DROP CONSTRAINT "securityInfo_loanId_fkey";

-- AddForeignKey
ALTER TABLE "loan" ADD CONSTRAINT "loan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loanInformation" ADD CONSTRAINT "loanInformation_loanId_fkey" FOREIGN KEY ("loanId") REFERENCES "loan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "securityInfo" ADD CONSTRAINT "securityInfo_loanId_fkey" FOREIGN KEY ("loanId") REFERENCES "loan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invester" ADD CONSTRAINT "invester_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
