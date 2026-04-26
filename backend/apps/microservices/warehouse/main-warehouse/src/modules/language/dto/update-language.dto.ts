import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateLanguageDto {
  @ApiPropertyOptional({ example: 'LANG-002' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  languageDocument?: string;

  // Backward compatibility for older clients still sending "code"
  @ApiPropertyOptional({ example: 'EN' })
  @IsOptional()
  @IsString()
  @MaxLength(10)
  code?: string;

  @ApiPropertyOptional({ example: 'English' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;
}
