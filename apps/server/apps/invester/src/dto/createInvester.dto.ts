import { status } from '@prisma/client';
import {
  IsString,
  IsEmail,
  IsNumber,
  IsEnum,
  IsInt,
  Min,
} from 'class-validator';

export class CreateInvestorDto {
  @IsString()
  fullName: string;

  @IsEmail()
  email: string;

  @IsString()
  city: string;

  @IsString()
  phone: string;

  @IsString()
  planName: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsString()
  state: string;

  @IsEnum(status)
  status: status;

  @IsString()
  streetAddress: string;

  @IsInt()
  @Min(0)
  zipCode: number;
}
