import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateSupplierDto {
  @ApiProperty({ example: 'Hilol Trade' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional({ example: '+998901234567' })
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
}
