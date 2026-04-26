import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class RejectBranchReplenishmentRequestDto {
  @ApiPropertyOptional({ example: 'Insufficient stock in source warehouse' })
  @IsOptional()
  @IsString()
  reason?: string;
}
