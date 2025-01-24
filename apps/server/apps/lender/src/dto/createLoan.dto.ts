import {
  IsInt,
  IsString,
  IsNumber,
  IsOptional,
  IsDate,
  IsEnum,
  ValidateNested,
  IsEmail,
  Min,
  MaxLength,
  IsPositive,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  LoanApplication,
  LoanTerm,
  HowHear,
  MaritialState,
  CollateralType,
  status,
  payment,
} from '@prisma/client';

export class PersonalInformationDto {
  @IsString()
  @MaxLength(100)
  fullName: string;

  @IsEmail()
  email: string;

  @IsDate()
  @Type(() => Date)
  dateOfBirth: Date;

  @IsString()
  @MaxLength(15)
  phone: string; // Updated to match Prisma schema

  @IsEnum(MaritialState)
  maritialState: MaritialState;

  @IsString()
  @MaxLength(255)
  address: string;

  @IsString()
  @MaxLength(255)
  streetAddress: string;

  @IsString()
  @MaxLength(100)
  city: string;

  @IsInt()
  @Min(10000) // Assuming a valid minimum for zip code
  zipCode: number; // Kept as Int to match Prisma schema

  @IsString()
  @Min(0)
  livedInAddress: string; // Kept as Int to match Prisma schema

  @IsString()
  @MaxLength(100)
  presentEmployer: string;

  @IsString()
  @MaxLength(100)
  occupation: string;

  @IsNumber()
  @IsPositive()
  monthlyIncome: number;

  @IsNumber()
  @IsPositive()
  yearlyIncome: number;
}

export class SecurityInfoDto {
  @IsEnum(CollateralType)
  collateralType: CollateralType;

  @IsString()
  @MaxLength(255)
  collateralDescription: string;

  @IsNumber()
  @IsPositive()
  estimatedValue: number; // Updated to Number for accuracy

  @IsString()
  @MaxLength(100)
  guarantorsName: string;

  @IsString()
  @MaxLength(15)
  guarantorsContact: string;

  @IsString()
  @MaxLength(50)
  guarantorsRelationship: string;
}

export class CreateLoanDto {
  @IsEnum(LoanApplication)
  applicationType: LoanApplication;

  @IsNumber()
  @IsPositive()
  amount: number;

  @IsEnum(LoanTerm)
  term: LoanTerm;

  @IsNumber()
  @IsPositive()
  interest: number;

  @IsString()
  @MaxLength(255)
  purpose: string;

  @IsEnum(HowHear)
  hearAboutUs: HowHear;

  @IsEnum(status)
  status: status;

  @IsEnum(payment)
  paymentMethod: payment;

  @IsInt()
  @IsPositive()
  userId: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => PersonalInformationDto)
  personalInfo?: PersonalInformationDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SecurityInfoDto)
  securityInfo?: SecurityInfoDto;
}
