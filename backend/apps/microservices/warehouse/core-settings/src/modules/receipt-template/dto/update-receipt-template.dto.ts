import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateReceiptTemplateDto {
  @ApiPropertyOptional({ example: 'Barakot Book' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  storeName?: string;

  @ApiPropertyOptional({ example: 'Xaridingiz uchun rahmat!' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  footerText?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  showQr?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  showSeller?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  showParty?: boolean;

  @ApiPropertyOptional({ example: '+998 90 123 45 67' })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  storePhone?: string;

  @ApiPropertyOptional({ example: 'Toshkent sh., Chilonzor' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  storeAddress?: string;

  @ApiPropertyOptional({ example: '80mm' })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  paperSize?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  showDateTime?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  showDocumentNumber?: boolean;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  showHeaderDivider?: boolean;

  @ApiPropertyOptional({ example: 'center' })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  headerAlign?: string;

  @ApiPropertyOptional({ example: 'center' })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  footerAlign?: string;

  @ApiPropertyOptional({ example: 'bottom' })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  qrPosition?: string;
}
