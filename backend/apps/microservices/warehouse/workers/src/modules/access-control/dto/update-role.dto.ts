import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayUnique,
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class UpdateRoleDto {
  @ApiPropertyOptional({ example: 'manager' })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  name?: string;

  @ApiPropertyOptional({
    type: [Number],
    description: 'Permission identifiers (empty array allowed)',
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  permissionIds?: number[];
}
