import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateBranchPaymentDto {
  @ApiProperty({ example: 3 })
  @IsNumber()
  @Min(1)
  branchId: number;

  @ApiProperty({ enum: ['SOM', 'DOLLAR', 'KARTA'], example: 'SOM' })
  @IsIn(['SOM', 'DOLLAR', 'KARTA'])
  paymentType: 'SOM' | 'DOLLAR' | 'KARTA';

  @ApiProperty({ example: 150000 })
  @IsNumber()
  @Min(0.01)
  amount: number;

  @ApiPropertyOptional({ example: 12850 })
  @IsOptional()
  @IsNumber()
  @Min(0.0001)
  exchangeRate?: number;

  @ApiPropertyOptional({ example: '2026-03-17T08:00:00.000Z' })
  @IsOptional()
  @IsString()
  transactionDate?: string;

  @ApiPropertyOptional({ example: 'Fillialdan to‘lov olindi' })
  @IsOptional()
  @IsString()
  notes?: string;
}

