import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from '@common/dtos/pagination-query.dto';
import { IsIn, IsOptional, IsString } from 'class-validator';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export class PermissionsQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ enum: METHODS, description: 'HTTP method filter' })
  @IsOptional()
  @IsString()
  @IsIn(METHODS)
  method?: string;

  @ApiPropertyOptional({ description: 'Path contains filter' })
  @IsOptional()
  @IsString()
  path?: string;
}
