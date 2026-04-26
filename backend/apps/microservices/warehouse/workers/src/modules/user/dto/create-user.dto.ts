import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Type,
  Transform,
} from 'class-transformer';
import {
  IsNumber,
  IsInt,
  IsOptional,
  IsString,
  IsEmail,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiPropertyOptional({ example: 'admin' })
  @Transform(({ value }) => {
    const input: unknown = value;
    if (typeof input !== 'string') return input;
    const normalized = input.trim();
    return normalized.length > 0 ? normalized : undefined;
  })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiPropertyOptional({ example: 'Admin@123' })
  @Transform(({ value }) => {
    const input: unknown = value;
    if (typeof input !== 'string') return input;
    const normalized = input.trim();
    return normalized.length > 0 ? normalized : undefined;
  })
  @IsOptional()
  @IsString()
  @MinLength(5, { message: 'Parol kamida 5 ta belgidan iborat bo‘lishi kerak' })
  password?: string;

  @ApiPropertyOptional({
    type: Number,
    description: 'Role identifier to assign to the user',
  })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  roleId?: number;

  @ApiProperty({ required: false, example: 'Farxod' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ required: false, example: 'Kamolov' })
  @IsOptional()
  @IsString()
  surname?: string;

  @ApiProperty({ required: false, example: '953660330' })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @ApiProperty({ required: false, example: 'user@example.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({ required: false, example: 'Namangan' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiProperty({ required: false, example: 3000000 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  monthlySalary?: number;

  @ApiProperty({ required: false, example: '09:00' })
  @IsOptional()
  @IsString()
  arrivalTime?: string;

  @ApiProperty({ required: false, example: '18:00' })
  @IsOptional()
  @IsString()
  departureTime?: string;
}
