import { ApiProperty } from '@nestjs/swagger';
import {
  Type,
} from 'class-transformer';
import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'admin' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'Admin@123' })
  @IsString()
  @MinLength(5, { message: 'Parol kamida 5 ta belgidan iborat bo‘lishi kerak' })
  @Matches(/[A-Za-z]/, {
    message: 'Parolda kamida bitta harf bo‘lishi shart',
  })
  password: string;

  @ApiProperty({
    type: Number,
    description: 'Role identifier to assign to the user',
  })
  @Type(() => Number)
  @IsInt()
  roleId: number;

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
