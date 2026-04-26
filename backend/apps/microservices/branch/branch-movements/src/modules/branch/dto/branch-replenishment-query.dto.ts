import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';
import {
  BRANCH_REPLENISHMENT_ORIGIN_TYPES,
  BRANCH_REPLENISHMENT_STATUSES,
} from '../entities/branch-replenishment-request.entity';

export class BranchReplenishmentQueryDto {
  @ApiPropertyOptional({ enum: BRANCH_REPLENISHMENT_STATUSES })
  @IsOptional()
  @IsIn(BRANCH_REPLENISHMENT_STATUSES)
  status?: (typeof BRANCH_REPLENISHMENT_STATUSES)[number];

  @ApiPropertyOptional({ enum: BRANCH_REPLENISHMENT_ORIGIN_TYPES })
  @IsOptional()
  @IsIn(BRANCH_REPLENISHMENT_ORIGIN_TYPES)
  originType?: (typeof BRANCH_REPLENISHMENT_ORIGIN_TYPES)[number];
}
