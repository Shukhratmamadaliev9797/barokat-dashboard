import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, IsPositive } from 'class-validator';

export class AssignUserBranchDto {
  @ApiPropertyOptional({
    type: Number,
    description: 'Branch ID to assign',
    example: 1,
  })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  branchId: number;

  @ApiPropertyOptional({
    default: true,
    description: 'Whether assigned branch should become primary',
  })
  @IsOptional()
  @IsBoolean()
  isPrimary?: boolean;
}
