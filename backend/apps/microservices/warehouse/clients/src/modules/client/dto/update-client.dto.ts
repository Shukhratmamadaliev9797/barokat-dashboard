import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateClientDto {
  @ApiPropertyOptional({ example: 'Hilol Trade' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({ example: 'Abdullayev' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  surname?: string;

  @ApiPropertyOptional({ example: '+998901234567' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  telephone?: string;

  @ApiPropertyOptional({ example: '+998971112233', nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  telephone2?: string;

  @ApiPropertyOptional({ example: 'Toshkent sh., Chilonzor tumani' })
  @IsOptional()
  @IsString()
  address?: string;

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
