import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type { SalePriceTier } from '../helpers/sale-document.enums';
import { SaleDocument } from './sale-document.entity';

@Entity({ name: 'branch_sale_document_line' })
@Index('ix_sale_document_line_doc', ['saleDocumentId'])
@Index('ix_sale_document_line_variant', ['bookVariantId'])
export class SaleDocumentLine extends Extender {
  @Column({ name: 'branch_sale_document_id', type: 'integer', nullable: true })
  legacyBranchSaleDocumentId?: number;

  @Column({ name: 'sale_document_id', type: 'integer' })
  saleDocumentId: number;

  @ManyToOne(() => SaleDocument, (doc) => doc.lines)
  @JoinColumn({ name: 'sale_document_id' })
  saleDocument?: SaleDocument;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ name: 'barcode_snapshot', type: 'varchar', length: 255, nullable: true })
  barcodeSnapshot?: string;

  @Column({ name: 'title_snapshot', type: 'varchar', length: 500, nullable: true })
  titleSnapshot?: string;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({ name: 'unit_price', type: 'numeric', precision: 14, scale: 2 })
  unitPrice: string;

  @Column({ name: 'line_discount', type: 'numeric', precision: 14, scale: 2, default: '0' })
  lineDiscount: string;

  @Column({ name: 'line_total', type: 'numeric', precision: 16, scale: 2 })
  lineTotal: string;

  @Column({ name: 'price_tier', type: 'varchar', length: 20, default: 'retail' })
  priceTier: SalePriceTier;

  @Column({ name: 'cost_price_fifo', type: 'numeric', precision: 14, scale: 2, nullable: true })
  costPriceFifo?: string;

  @Column({ name: 'profit_amount', type: 'numeric', precision: 16, scale: 2, nullable: true })
  profitAmount?: string;

  @Column({ name: 'is_returned', type: 'boolean', default: false })
  isReturned: boolean;

  @Column({ name: 'returned_quantity', type: 'integer', default: 0 })
  returnedQuantity: number;

  @Column({ name: 'reserved_quantity', type: 'integer', default: 0 })
  reservedQuantity: number;
}
