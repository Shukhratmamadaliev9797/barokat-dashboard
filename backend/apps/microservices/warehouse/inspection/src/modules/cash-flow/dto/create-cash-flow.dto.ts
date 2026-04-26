import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDate,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { PAYMENT_METHODS } from '../../financial-transaction/helpers/financial-transaction.enums';
import { CASH_FLOW_LINE_FLOW_TYPES } from '../helpers/cash-flow.enums';

export class CreateCashFlowLineDto {
  @ApiProperty({ example: 'Naqd tushum' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  action: string;

  @ApiProperty({ enum: PAYMENT_METHODS, example: 'CASH_UZS' })
  @IsString()
  @IsIn(PAYMENT_METHODS)
  paymentMethod: (typeof PAYMENT_METHODS)[number];

  @ApiProperty({ enum: CASH_FLOW_LINE_FLOW_TYPES, example: 'KIRIM' })
  @IsString()
  @IsIn(CASH_FLOW_LINE_FLOW_TYPES)
  flowType: (typeof CASH_FLOW_LINE_FLOW_TYPES)[number];

  @ApiProperty({ example: 1500000 })
  @Type(() => Number)
  @IsPositive()
  amount: number;

  @ApiPropertyOptional({ example: "Qo'shimcha izoh" })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  note?: string;
}

export class CreateCashFlowDto {
  @ApiPropertyOptional({ example: '2026-04-01T10:30:00.000Z' })
  @Type(() => Date)
  @IsOptional()
  @IsDate()
  documentDate?: Date;

  @ApiPropertyOptional({ example: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  branchId?: number;

  @ApiPropertyOptional({ example: 'Kunlik kassa amali' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiProperty({ type: () => CreateCashFlowLineDto, isArray: true })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateCashFlowLineDto)
  lines: CreateCashFlowLineDto[];
}
