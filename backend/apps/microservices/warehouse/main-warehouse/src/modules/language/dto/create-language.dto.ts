import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateLanguageDto {
  @ApiProperty({ example: 'LANG-001' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  languageDocument: string;

  // Backward compatibility for older clients still sending "code"
  @ApiPropertyOptional({ example: 'EN' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  code?: string;

  @ApiProperty({ example: 'O`zbekcha' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
}
