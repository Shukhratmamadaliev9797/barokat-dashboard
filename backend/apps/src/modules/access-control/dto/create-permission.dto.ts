import { ApiProperty } from '@nestjs/swagger';
import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
} from 'class-validator';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export class CreatePermissionDto {
  @ApiProperty({ example: 'users.read' })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9_.:-]+$/i, {
    message:
      "Kod faqat harf, raqam, nuqta, defis yoki pastki chiziqdan iborat bo'lishi kerak",
  })
  code: string;

  @ApiProperty({ example: 'users' })
  @IsString()
  @IsNotEmpty()
  module: string;

  @ApiProperty({ example: 'read' })
  @IsString()
  @IsNotEmpty()
  action: string;

  @ApiProperty({ example: 'GET', enum: METHODS })
  @IsString()
  @IsIn(METHODS)
  method: string;

  @ApiProperty({ example: '/api/users' })
  @IsString()
  @IsNotEmpty()
  path: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  description?: string;
}
