/*
  Warnings:

  - You are about to drop the column `expiresAt` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `otp` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `verificationToken` on the `users` table. All the data in the column will be lost.
  - You are about to drop the column `verified` on the `users` table. All the data in the column will be lost.
  - Added the required column `status` to the `invester` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'UNVERIFIED';

-- DropIndex
DROP INDEX "users_verificationToken_key";

-- AlterTable
ALTER TABLE "invester" ADD COLUMN     "status" "status" NOT NULL;

-- AlterTable
ALTER TABLE "users" DROP COLUMN "expiresAt",
DROP COLUMN "otp",
DROP COLUMN "verificationToken",
DROP COLUMN "verified";
