import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsIn,
  IsEmail,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class UpdateUserDto {
  @ApiPropertyOptional({ description: 'Username' })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiPropertyOptional({ description: 'New password' })
  @IsOptional()
  @IsString()
  @MinLength(5)
  @Matches(/[A-Za-z]/, {
    message: 'Parolda kamida bitta harf bo\'lishi shart',
  })
  password?: string;

  @ApiPropertyOptional({
    type: Number,
    description: 'Updated role identifier',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  roleId?: number;

  @ApiPropertyOptional({ description: 'First name' })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiPropertyOptional({ description: 'Last name' })
  @IsOptional()
  @IsString()
  surname?: string;

  @ApiPropertyOptional({ description: 'Phone number' })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  @ApiPropertyOptional({ description: 'Email address' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ description: 'Address' })
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional({ description: 'Monthly salary' })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  monthlySalary?: number;

  @ApiPropertyOptional({ description: 'Arrival time HH:mm' })
  @IsOptional()
  @IsString()
  arrivalTime?: string;

  @ApiPropertyOptional({ description: 'Departure time HH:mm' })
  @IsOptional()
  @IsString()
  departureTime?: string;

  @ApiPropertyOptional({
    description: 'Employment status',
    enum: ['active', 'terminated'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['active', 'terminated'])
  employmentStatus?: 'active' | 'terminated';
}
