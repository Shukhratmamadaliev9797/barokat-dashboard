import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class BookVariantSearchResponseDto {
  @ApiProperty({ example: 12 })
  id: number;

  @ApiProperty({ example: 3 })
  bookId: number;

  @ApiPropertyOptional({ example: 5 })
  authorId?: number | null;

  @ApiPropertyOptional({ example: 'Abdulla Qodiriy' })
  authorName?: string | null;

  @ApiPropertyOptional({ example: 2 })
  publisherId?: number | null;

  @ApiPropertyOptional({ example: 'Sharq nashriyoti' })
  publisherName?: string | null;

  @ApiPropertyOptional({ example: 8 })
  categoryId?: number | null;

  @ApiPropertyOptional({ example: 'Badiiy adabiyot' })
  categoryName?: string | null;

  @ApiPropertyOptional({ example: 11 })
  subCategoryId?: number | null;

  @ApiPropertyOptional({ example: 'Tarixiy roman' })
  subCategoryName?: string | null;

  @ApiPropertyOptional({ example: '9789999999999' })
  barcode?: string | null;

  @ApiProperty({ example: 'AB-00001' })
  code: string;

  @ApiPropertyOptional({ example: 320 })
  pageCount?: number | null;

  @ApiPropertyOptional({ example: 'yumshoq' })
  coverType?: string | null;

  @ApiPropertyOptional({ example: "O'zbek tili" })
  writtenLanguageName?: string | null;

  @ApiPropertyOptional({ example: 'Ingliz tili' })
  contentLanguageName?: string | null;

  @ApiProperty({ example: 'Atomik odatlar' })
  title: string;

  @ApiPropertyOptional({ example: "Kitob haqida qisqacha ma'lumot" })
  description?: string | null;

  @ApiPropertyOptional({
    example: "Ruchka ko'k 0.7",
    description:
      'Book.product_name value when present (especially for products)',
  })
  productName?: string | null;

  @ApiProperty({
    description: 'Pill label shown in search results',
    example: "Yumshoq · O'zbek",
  })
  variantText: string;

  @ApiProperty({ enum: ['book', 'product'], example: 'book' })
  itemType: 'book' | 'product';

  @ApiPropertyOptional({
    enum: ['gram', 'dona', 'qadoq'],
    description: 'Populated for products only',
  })
  unit?: 'gram' | 'dona' | 'qadoq' | null;

  @ApiPropertyOptional({
    example: 'A4',
    description: 'Product marking, null for books',
  })
  marking?: string | null;

  @ApiPropertyOptional({
    example: '/uploads/books/12-atomik-odatlar/cover-1700000000-ab12cd34.jpg',
    description: 'Primary image url for web card',
  })
  imageUrl?: string | null;

  @ApiPropertyOptional({
    type: [String],
    example: [
      '/uploads/books/12-atomik-odatlar/cover-1700000000-ab12cd34.jpg',
      '/uploads/books/12-atomik-odatlar/inside-1700000001-ef56ab78.jpg',
    ],
    description: 'All variant images (book_variant.image_url array).',
  })
  imageUrls?: string[] | null;

  @ApiPropertyOptional({
    example: 12500,
    description: 'Current wholesale price for variant',
  })
  wholesalePrice?: number | null;

  @ApiPropertyOptional({
    example: 13000,
    description: 'Current sale price for variant',
  })
  salePrice?: number | null;

  @ApiPropertyOptional({
    example: 13500,
    description: 'Current retail price for variant',
  })
  retailPrice?: number | null;

  @ApiPropertyOptional({
    example: 12000,
    description: 'Latest kirim narxi (stock_lot.cost_price)',
  })
  incomingPrice?: number | null;

  @ApiPropertyOptional({
    example: 153,
    description:
      'Confirmed sotuv hujjatlarida ushbu variant necha dona sotilgani.',
  })
  soldQuantity?: number;

  @ApiPropertyOptional({
    example: 27,
    description:
      "Joriy haftada (POS confirmed + online paid/delivered) sotilgan miqdor.",
  })
  weeklySoldQuantity?: number;

  @ApiPropertyOptional({
    example: 96,
    description:
      "Joriy oyda (POS confirmed + online paid/delivered) sotilgan miqdor.",
  })
  monthlySoldQuantity?: number;

  @ApiProperty({
    example: 47,
    description:
      'Sum of active stock lots (transitional source may be inventory_batch)',
  })
  currentStock: number;

  @ApiProperty({
    example: 6,
    description:
      'Variant qatnashgan kirim hujjatlari soni (necha marta kirim qilingan).',
  })
  incomingCount: number;
}
