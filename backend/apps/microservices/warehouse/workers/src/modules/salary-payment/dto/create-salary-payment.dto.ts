import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsIn,
  Min,
} from 'class-validator';

const PAYMENT_TYPES = ['som', 'dollar', 'otkazma'] as const;

export class CreateSalaryPaymentRowDto {
  @ApiProperty({ example: 11 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  employeeId: number;

  @ApiProperty({ example: 'som', enum: PAYMENT_TYPES })
  @IsIn(PAYMENT_TYPES)
  paymentType: (typeof PAYMENT_TYPES)[number];

  @ApiPropertyOptional({ example: 3000000 })
  @Type(() => Number)
  @IsOptional()
  @IsNumber()
  @Min(0)
  monthlySalary?: number;

  @ApiProperty({ example: 3000000 })
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  amount: number;
}

export class CreateSalaryPaymentDto {
  @ApiPropertyOptional({ example: '2026-03-16T09:30:00.000Z' })
  @IsOptional()
  @IsDateString()
  paymentDate?: string;

  @ApiPropertyOptional({ example: 'admin' })
  @IsOptional()
  @IsString()
  paidByUser?: string;

  @ApiProperty({ type: CreateSalaryPaymentRowDto, isArray: true })
  @IsArray()
  @ArrayMinSize(1)
  @Type(() => CreateSalaryPaymentRowDto)
  rows: CreateSalaryPaymentRowDto[];
}
