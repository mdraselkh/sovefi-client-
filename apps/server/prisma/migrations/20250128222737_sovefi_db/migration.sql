-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('Male', 'Female', 'Others');

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('UNVERIFIED', 'SUPERADMIN', 'BORROWER', 'LENDER');

-- CreateEnum
CREATE TYPE "LoanApplication" AS ENUM ('Individual', 'Joint');

-- CreateEnum
CREATE TYPE "HowHear" AS ENUM ('Website', 'Facebook', 'Other');

-- CreateEnum
CREATE TYPE "MaritialState" AS ENUM ('Single', 'Married', 'Other');

-- CreateEnum
CREATE TYPE "CollateralType" AS ENUM ('Property', 'Vehicle', 'SavingsInvestment', 'Other');

-- CreateEnum
CREATE TYPE "status" AS ENUM ('Approved', 'Pending', 'Rejected');

-- CreateEnum
CREATE TYPE "payment" AS ENUM ('Autopay', 'Invoice');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'UNVERIFIED',
    "gender" "Gender" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "verify" BOOLEAN NOT NULL DEFAULT false,
    "verifiedAt" TIMESTAMP(3),
    "resetToken" TEXT,
    "resetTokenExpiry" TIMESTAMP(3),
    "lastActive" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visit" (
    "id" SERIAL NOT NULL,
    "ip" TEXT NOT NULL,
    "userAgent" TEXT,
    "deviceType" TEXT NOT NULL,
    "visitedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Visit_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ticket" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "subject" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "senderId" INTEGER NOT NULL,

    CONSTRAINT "ticket_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loan" (
    "id" SERIAL NOT NULL,
    "applicationType" "LoanApplication" NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "term" TEXT NOT NULL,
    "interest" DOUBLE PRECISION NOT NULL,
    "purpose" TEXT NOT NULL,
    "hearAboutUs" "HowHear" NOT NULL,
    "paymentMethod" "payment" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER NOT NULL,
    "status" "status" NOT NULL DEFAULT 'Pending',

    CONSTRAINT "loan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "loanInformation" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "dateOfBirth" TIMESTAMP(3) NOT NULL,
    "phone" TEXT NOT NULL,
    "maritialState" "MaritialState" NOT NULL,
    "address" TEXT NOT NULL,
    "streetAddress" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "zipCode" INTEGER NOT NULL,
    "livedInAddress" TEXT NOT NULL,
    "presentEmployer" TEXT NOT NULL,
    "occupation" TEXT NOT NULL,
    "monthlyIncome" DOUBLE PRECISION NOT NULL,
    "yearlyIncome" DOUBLE PRECISION NOT NULL,
    "loanId" INTEGER NOT NULL,

    CONSTRAINT "loanInformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "securityInfo" (
    "id" SERIAL NOT NULL,
    "collateralType" "CollateralType" NOT NULL,
    "collateralDescription" TEXT NOT NULL,
    "estimatedValue" DOUBLE PRECISION NOT NULL,
    "guarantorsName" TEXT NOT NULL,
    "guarantorsContact" TEXT NOT NULL,
    "guarantorsRelationship" TEXT NOT NULL,
    "loanId" INTEGER NOT NULL,

    CONSTRAINT "securityInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "invester" (
    "id" SERIAL NOT NULL,
    "fullName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "planName" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "state" TEXT NOT NULL,
    "status" "status" NOT NULL DEFAULT 'Pending',
    "streetAddress" TEXT NOT NULL,
    "zipCode" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "userId" INTEGER NOT NULL,

    CONSTRAINT "invester_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_resetToken_key" ON "users"("resetToken");

-- CreateIndex
CREATE UNIQUE INDEX "Visit_ip_key" ON "Visit"("ip");

-- CreateIndex
CREATE UNIQUE INDEX "loanInformation_loanId_key" ON "loanInformation"("loanId");

-- CreateIndex
CREATE UNIQUE INDEX "securityInfo_loanId_key" ON "securityInfo"("loanId");

-- AddForeignKey
ALTER TABLE "loan" ADD CONSTRAINT "loan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "loanInformation" ADD CONSTRAINT "loanInformation_loanId_fkey" FOREIGN KEY ("loanId") REFERENCES "loan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "securityInfo" ADD CONSTRAINT "securityInfo_loanId_fkey" FOREIGN KEY ("loanId") REFERENCES "loan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "invester" ADD CONSTRAINT "invester_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
