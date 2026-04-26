import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsPositive } from 'class-validator';
import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';

export class UserListQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({
    type: Number,
    description: 'Filter users assigned to a branch',
    example: 2,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  branchId?: number;

  @ApiPropertyOptional({
    enum: ['warehouse', 'branch'],
    description:
      "User scope filter. 'warehouse' users are not assigned to any active branch; 'branch' users have at least one active branch assignment.",
    example: 'warehouse',
  })
  @IsOptional()
  @IsIn(['warehouse', 'branch'])
  scope?: 'warehouse' | 'branch';
}
