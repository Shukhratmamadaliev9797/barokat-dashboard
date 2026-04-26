import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CancelBranchWarehouseTransferDto {
  @ApiPropertyOptional({ example: "Noto'g'ri yaratilgan hujjat" })
  @IsOptional()
  @IsString()
  reason?: string;
}
