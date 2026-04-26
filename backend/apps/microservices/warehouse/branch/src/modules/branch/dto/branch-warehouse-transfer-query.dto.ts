import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsIn, IsOptional } from 'class-validator';
import { BRANCH_WAREHOUSE_TRANSFER_STATUSES } from '../entities/branch-warehouse-transfer.entity';

export class BranchWarehouseTransferQueryDto {
  @ApiPropertyOptional({ enum: BRANCH_WAREHOUSE_TRANSFER_STATUSES })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : undefined,
  )
  @IsIn(BRANCH_WAREHOUSE_TRANSFER_STATUSES)
  status?: (typeof BRANCH_WAREHOUSE_TRANSFER_STATUSES)[number];
}
