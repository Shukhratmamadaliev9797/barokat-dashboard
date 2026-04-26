import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, ValidateNested } from 'class-validator';
import { CreateSaleDocumentLineDto } from './create-sale-document.dto';

export class ReplaceSaleDocumentLinesDto {
  @ApiProperty({ type: () => CreateSaleDocumentLineDto, isArray: true })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateSaleDocumentLineDto)
  lines: CreateSaleDocumentLineDto[];
}
