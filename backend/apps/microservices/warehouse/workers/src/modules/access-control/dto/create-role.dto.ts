import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsNotEmpty,
  IsString,
} from 'class-validator';

export class CreateRoleDto {
  @ApiProperty({ example: 'manager' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ type: [Number], description: 'Permission identifiers' })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  permissionIds: number[];
}
