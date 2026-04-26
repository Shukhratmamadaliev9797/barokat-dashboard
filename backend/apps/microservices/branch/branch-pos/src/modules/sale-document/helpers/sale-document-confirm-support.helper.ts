import type { QueryRunner } from 'typeorm';
import type { SaleDocument } from '../entities/sale-document.entity';
import type { SaleDocumentLine } from '../entities/sale-document-line.entity';

export async function upsertSaleNetProfitSnapshots(
  qr: QueryRunner,
  doc: SaleDocument,
  lines: SaleDocumentLine[],
  saleDate: Date,
): Promise<void> {
  for (const line of lines) {
    await qr.query(
      `INSERT INTO sale_net_profit_snapshot (
         sale_date,
         product_name,
         sale_document_id,
         sale_document_line_id,
         warehouse_id,
         quantity,
         supplier_unit_price,
         sale_unit_price,
         profit_amount,
         source_system,
         is_active,
         updated_at
       ) VALUES (
         $1, $2, $3, $4, $5, $6, $7, $8, $9, 'branch_pos', true, NOW()
       )
       ON CONFLICT (sale_document_line_id)
       DO UPDATE SET
         sale_date = EXCLUDED.sale_date,
         product_name = EXCLUDED.product_name,
         sale_document_id = EXCLUDED.sale_document_id,
         warehouse_id = EXCLUDED.warehouse_id,
         quantity = EXCLUDED.quantity,
         supplier_unit_price = EXCLUDED.supplier_unit_price,
         sale_unit_price = EXCLUDED.sale_unit_price,
         profit_amount = EXCLUDED.profit_amount,
         source_system = EXCLUDED.source_system,
         is_active = true,
         updated_at = NOW()`,
      [
        saleDate.toISOString(),
        line.titleSnapshot ?? null,
        doc.id,
        line.id,
        doc.warehouseId ?? null,
        Number(line.quantity ?? 0),
        Number(line.costPriceFifo ?? 0),
        Number(line.unitPrice ?? 0),
        Number(line.profitAmount ?? 0),
      ],
    );
  }
}
