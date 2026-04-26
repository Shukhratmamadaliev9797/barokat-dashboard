import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

export type BranchPaymentStatusFilter = 'active' | 'cancelled' | 'all';

export class BranchPaymentQueryDto {
  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ example: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  limit?: number = 50;

  @ApiPropertyOptional({ example: 3 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  branchId?: number;

  @ApiPropertyOptional({
    enum: ['active', 'cancelled', 'all'],
    default: 'active',
    example: 'active',
  })
  @IsOptional()
  @IsIn(['active', 'cancelled', 'all'])
  status?: BranchPaymentStatusFilter = 'active';
}
