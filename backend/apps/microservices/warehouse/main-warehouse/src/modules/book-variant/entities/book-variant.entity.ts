import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index } from 'typeorm';

export const BOOK_COVER_TYPES = ['yumshoq', 'qattiq', 'flexible'] as const;
export type BookCoverType = (typeof BOOK_COVER_TYPES)[number];

@Entity({ name: 'book_variant' })
@Index('ux_book_variant_code_active', ['code'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ux_book_variant_variant_number_active', ['variantNumber'], {
  unique: true,
  where: '"isActive" = true',
})
@Index('ix_book_variant_book_id', ['bookId'])
@Index('ix_book_variant_active_created', ['isActive', 'createdAt'])
export class BookVariant extends Extender {
  @Column({
    name: 'variant_number',
    type: 'bigint',
    generated: 'increment',
    unique: true,
  })
  variantNumber: string;

  @Column({ name: 'book_id', type: 'integer' })
  bookId: number;

  @Column({ name: 'author_id', type: 'integer', nullable: true })
  // v1 keeps a single author pointer for old compatibility.
  // Multi-author support will be added via a junction table.
  authorId?: number;

  @Column({ name: 'publisher_id', type: 'integer', nullable: true })
  publisherId?: number;

  @Column({ name: 'category_id', type: 'integer', nullable: true })
  categoryId?: number;

  @Column({ name: 'sub_category_id', type: 'integer', nullable: true })
  subCategoryId?: number;

  @Column({
    name: 'cover_type',
    type: 'enum',
    enum: BOOK_COVER_TYPES,
    nullable: true,
  })
  coverType?: BookCoverType | null;

  @Column({ name: 'format', type: 'varchar', length: 120, nullable: true })
  format?: string | null;

  @Column({ name: 'written_language_id', type: 'integer', nullable: true })
  writtenLanguageId?: number;

  @Column({ name: 'content_language_id', type: 'integer', nullable: true })
  contentLanguageId?: number;

  @Column({ name: 'code', type: 'bigint' })
  code: string;

  @Column({ type: 'varchar', length: 32, nullable: true })
  barcode?: string;

  @Column({ name: 'barcode_type', type: 'varchar', length: 30, nullable: true })
  barcodeType?: string;

  @Column({ name: 'page_count', type: 'integer', nullable: true })
  pageCount?: number;

  @Column({ name: 'is_new_book', type: 'boolean', default: false })
  isNewBook: boolean;

  @Column({ name: 'hide_from_web_app', type: 'boolean', default: false })
  hideFromWebApp: boolean;

  @Column({ name: 'is_best_seller', type: 'boolean', default: false })
  isBestSeller: boolean;

  @Column({ name: 'is_visible_in_warehouse', type: 'boolean', default: true })
  isVisibleInWarehouse: boolean;

  @Column({ name: 'warning_quantity', type: 'integer', nullable: true })
  warningQuantity?: number;

  @Column({ name: 'image_url', type: 'text', array: true, nullable: true })
  imageUrls?: string[];

  @Column({ name: 'last_inventoried_at', type: 'timestamptz', nullable: true })
  lastInventoriedAt?: Date;

  @Column({
    name: 'last_inventory_document_id',
    type: 'integer',
    nullable: true,
  })
  lastInventoryDocumentId?: number;

  @Column({
    name: 'last_inventoried_by',
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  lastInventoriedBy?: string;
}
