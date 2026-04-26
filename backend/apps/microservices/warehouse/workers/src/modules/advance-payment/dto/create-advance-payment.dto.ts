import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDateString, IsIn, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';

const PAYMENT_TYPES = ['som', 'dollar', 'otkazma'] as const;
const ENTRY_TYPES = ['advance', 'salary'] as const;

export class CreateAdvancePaymentDto {
  @ApiProperty({ example: 11 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  employeeId: number;

  @ApiProperty({ example: 750000 })
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  amount: number;

  @ApiPropertyOptional({ example: 'som', enum: PAYMENT_TYPES, default: 'som' })
  @IsOptional()
  @IsIn(PAYMENT_TYPES)
  paymentType?: (typeof PAYMENT_TYPES)[number];

  @ApiPropertyOptional({ example: 'advance', enum: ENTRY_TYPES, default: 'advance' })
  @IsOptional()
  @IsIn(ENTRY_TYPES)
  entryType?: (typeof ENTRY_TYPES)[number];

  @ApiPropertyOptional({ example: '2026-03-17T08:10:00.000Z' })
  @IsOptional()
  @IsDateString()
  paymentDate?: string;

  @ApiPropertyOptional({ example: 'Admin User' })
  @IsOptional()
  @IsString()
  paidByUser?: string;

  @ApiPropertyOptional({ example: 'Mart oyi avansi' })
  @IsOptional()
  @IsString()
  note?: string;
}
