import { Extender } from '@common/entities/base.entity';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import type { SaleReturnRestockMode } from '../helpers/sale-return.enums';
import { SaleReturnDocument } from './sale-return-document.entity';

@Entity({ name: 'branch_sale_return_line' })
@Index('ix_sale_return_line_doc', ['saleReturnDocumentId'])
@Index('ix_sale_return_line_variant', ['bookVariantId'])
export class SaleReturnLine extends Extender {
  @Column({ name: 'branch_sale_return_document_id', type: 'integer', nullable: true })
  legacyBranchSaleReturnDocumentId?: number;

  @Column({ name: 'sale_return_document_id', type: 'integer' })
  saleReturnDocumentId: number;

  @ManyToOne(() => SaleReturnDocument, (doc) => doc.lines)
  @JoinColumn({ name: 'sale_return_document_id' })
  saleReturnDocument?: SaleReturnDocument;

  @Column({ name: 'sale_document_line_id', type: 'integer', nullable: true })
  saleDocumentLineId?: number;

  @Column({ name: 'branch_sale_document_line_id', type: 'integer', nullable: true })
  legacyBranchSaleDocumentLineId?: number;

  @Column({ name: 'book_variant_id', type: 'integer' })
  bookVariantId: number;

  @Column({ type: 'integer' })
  quantity: number;

  @Column({ name: 'refund_price', type: 'numeric', precision: 14, scale: 2 })
  refundPrice: string;

  @Column({ name: 'refund_total', type: 'numeric', precision: 16, scale: 2 })
  refundTotal: string;

  @Column({ name: 'restock_mode', type: 'varchar', length: 20, default: 'to_stock' })
  restockMode: SaleReturnRestockMode;
}
