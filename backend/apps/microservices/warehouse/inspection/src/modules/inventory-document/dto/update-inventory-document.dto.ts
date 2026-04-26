import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { InventoryDocumentLineInputDto } from './inventory-document-line-input.dto';

export class UpdateInventoryDocumentDto {
  @ApiPropertyOptional({ example: '2026-03-11T10:00:00.000Z' })
  @IsOptional()
  @IsString()
  countedAt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  notes?: string;

  @ApiPropertyOptional({ type: [InventoryDocumentLineInputDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InventoryDocumentLineInputDto)
  lines?: InventoryDocumentLineInputDto[];
}
