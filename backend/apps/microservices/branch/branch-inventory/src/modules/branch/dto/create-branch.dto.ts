import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEmail,
  IsIn,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  Min,
  ValidateNested,
} from 'class-validator';
import { BRANCH_STATUSES } from '../entities/branch.entity';

export class CreateBranchInventoryLineDto {
  @ApiProperty({ example: 1 })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookVariantId: number;

  @ApiPropertyOptional({ example: 0, default: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  onHandQuantity?: number;

  @ApiPropertyOptional({ example: 0, default: 0 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(0)
  reservedQuantity?: number;

  @ApiPropertyOptional({ example: 25000, default: 0 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  warehousePurchasePrice?: number;

  @ApiPropertyOptional({ example: 32000 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  sellingPrice?: number;

  @ApiPropertyOptional({ example: 32000 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  salePrice?: number;

  @ApiPropertyOptional({ example: 35000 })
  @Type(() => Number)
  @IsOptional()
  @Min(0)
  retailPrice?: number;
}

export class CreateBranchDto {
  @ApiProperty({ example: 'Chilonzor Branch' })
  @IsString()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ example: 'FIL-001' })
  @IsOptional()
  @IsString()
  @MaxLength(40)
  branchDocument?: string;

  @ApiPropertyOptional({ enum: BRANCH_STATUSES, example: 'active', default: 'active' })
  @IsOptional()
  @IsIn(BRANCH_STATUSES)
  status?: (typeof BRANCH_STATUSES)[number];

  @ApiPropertyOptional({ example: '+998901234567' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  phoneNumber?: string;

  @ApiPropertyOptional({ example: 'branch@example.com' })
  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;
  @ApiProperty({ example: '12 Muqimiy Street' })
  @IsString()
  @MaxLength(255)
  addressLine1: string;
  @ApiPropertyOptional({ example: 'Tashkent' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  city?: string;

  @ApiPropertyOptional({ example: 'Tashkent Region' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  region?: string;

  @ApiPropertyOptional({ example: 'Main district branch' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ type: () => CreateBranchInventoryLineDto, isArray: true })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateBranchInventoryLineDto)
  inventory?: CreateBranchInventoryLineDto[];
}
