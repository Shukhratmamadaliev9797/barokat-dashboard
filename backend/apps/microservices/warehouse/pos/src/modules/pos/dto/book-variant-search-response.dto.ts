import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BookVariantSearchResponseDto {
  @ApiProperty({ example: 12 })
  id: number;

  @ApiProperty({ example: 3 })
  bookId: number;

  @ApiPropertyOptional({ example: '9789999999999' })
  barcode?: string | null;

  @ApiProperty({ example: 'AB-00001' })
  code: string;

  @ApiProperty({ example: 'Atomik odatlar' })
  title: string;

  @ApiProperty({ description: 'Pill label shown in search results', example: "Yumshoq · O'zbek" })
  variantText: string;

  @ApiProperty({ enum: ['book', 'product'], example: 'book' })
  itemType: 'book' | 'product';

  @ApiPropertyOptional({ enum: ['gram', 'dona', 'qadoq'], description: 'Populated for products only' })
  unit?: 'gram' | 'dona' | 'qadoq' | null;

  @ApiPropertyOptional({ example: 'A4', description: 'Product marking, null for books' })
  marking?: string | null;

  @ApiProperty({ example: 47, description: 'Sum of active stock lots (transitional source may be inventory_batch)' })
  currentStock: number;

  @ApiPropertyOptional({ example: 55000, nullable: true })
  wholesalePrice?: number | null;

  @ApiPropertyOptional({ example: 60000, nullable: true })
  salePrice?: number | null;

  @ApiPropertyOptional({ example: 65000, nullable: true })
  retailPrice?: number | null;

  @ApiProperty({ example: 60000, description: 'Resolved unit price by selected price tier' })
  selectedPrice: number;

  @ApiProperty({ enum: ['UZS', 'USD'], example: 'UZS' })
  priceCurrency: 'UZS' | 'USD';
}
