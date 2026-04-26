import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';
import { BRANCH_REPLENISHMENT_STATUSES } from '../entities/branch-replenishment-request.entity';

export class BranchReplenishmentQueryDto {
  @ApiPropertyOptional({ enum: BRANCH_REPLENISHMENT_STATUSES })
  @IsOptional()
  @IsIn(BRANCH_REPLENISHMENT_STATUSES)
  status?: (typeof BRANCH_REPLENISHMENT_STATUSES)[number];
}
