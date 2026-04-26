import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateClientDto {
  @ApiProperty({ example: 'Hilol Trade' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiProperty({ example: 'Abdullayev' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  surname: string;

  @ApiProperty({ example: '+998901234567' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  telephone: string;

  @ApiPropertyOptional({ example: '+998971112233', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  telephone2?: string;

  @ApiProperty({ example: 'Toshkent sh., Chilonzor tumani' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiPropertyOptional({ example: '2026-12-31' })
  @IsOptional()
  @IsDateString()
  term?: string;

  @ApiPropertyOptional({ example: 12, nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  assignedUserId?: number;
}
