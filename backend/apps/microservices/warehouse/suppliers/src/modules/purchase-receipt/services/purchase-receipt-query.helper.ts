import { NotFoundException } from '@nestjs/common';
import type { Repository } from 'typeorm';
import { PurchaseReceiptQueryDto } from '../dto/purchase-receipt-query.dto';
import { PurchaseReceiptListResponseDto } from '../dto/purchase-receipt-list-response.dto';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';

export async function findPurchaseReceipts(params: {
  repo: Repository<PurchaseReceipt>;
  query: PurchaseReceiptQueryDto;
}): Promise<PurchaseReceiptListResponseDto> {
  const { repo, query } = params;
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const offset = (page - 1) * limit;

  const conditions: string[] = ['kd."isActive" = true'];
  const values: (string | number | Date)[] = [];

  if (query.status) {
    values.push(query.status);
    conditions.push(`kd.status = $${values.length}`);
  }
  if (query.supplierId) {
    values.push(query.supplierId);
    conditions.push(`kd.supplier_id = $${values.length}`);
  }
  if (query.dateFrom) {
    values.push(new Date(query.dateFrom));
    conditions.push(`kd."createdAt" >= $${values.length}`);
  }
  if (query.dateTo) {
    values.push(new Date(query.dateTo));
    conditions.push(`kd."createdAt" <= $${values.length}`);
  }

  const where = conditions.join(' AND ');
  type CountRow = { total: string };
  const [{ total }] = await repo.manager.query<CountRow[]>(
    `SELECT COUNT(*) AS total FROM purchase_receipt kd WHERE ${where}`,
    values,
  );

  values.push(limit);
  const limitIdx = values.length;
  values.push(offset);
  const offsetIdx = values.length;

  type ListRow = {
    id: string;
    documentNumber: string;
    status: string;
    supplierId: string | null;
    warehouseId: string | null;
    supplierName: string | null;
    dueDate: string | null;
    purchaseCurrency: string;
    createdAt: Date;
    lineCount: string;
    totalQuantity: string;
    totalAmount: string;
  };

  const rows = await repo.manager.query<ListRow[]>(
    `
    SELECT
      kd.id,
      kd.document_number AS "documentNumber",
      kd.status,
      kd.supplier_id AS "supplierId",
      kd.warehouse_id AS "warehouseId",
      s.name AS "supplierName",
      NULL::date AS "dueDate",
      kd.purchase_currency AS "purchaseCurrency",
      kd."createdAt",
      COALESCE(agg.line_count, 0) AS "lineCount",
      COALESCE(agg.total_quantity, '0') AS "totalQuantity",
      COALESCE(agg.total_amount, '0') AS "totalAmount"
    FROM purchase_receipt kd
    LEFT JOIN supplier s ON s.id = kd.supplier_id
    LEFT JOIN LATERAL (
      SELECT
        COUNT(*)::integer AS line_count,
        SUM(l.quantity)::numeric(14,3)::text AS total_quantity,
        SUM(l.quantity * l.incoming_price)::numeric(14,2)::text AS total_amount
      FROM purchase_receipt_line l
      WHERE l.purchase_receipt_id = kd.id
        AND l."isActive" = true
    ) agg ON true
    WHERE ${where}
    ORDER BY kd."createdAt" DESC
    LIMIT $${limitIdx} OFFSET $${offsetIdx}
    `,
    values,
  );

  return {
    data: rows.map((row) => ({
      id: Number(row.id),
      documentNumber: row.documentNumber,
      status: row.status,
      supplierId: row.supplierId != null ? Number(row.supplierId) : undefined,
      warehouseId: Number(row.warehouseId ?? 1),
      supplierName: row.supplierName ?? undefined,
      dueDate: row.dueDate ?? undefined,
      purchaseCurrency: row.purchaseCurrency,
      lineCount: Number(row.lineCount),
      totalQuantity: row.totalQuantity,
      totalAmount: row.totalAmount,
      createdAt: new Date(row.createdAt),
    })),
    total: Number(total),
    page,
    limit,
  };
}

export async function findOnePurchaseReceipt(params: {
  repo: Repository<PurchaseReceipt>;
  lineRepo: Repository<PurchaseReceiptLine>;
  id: number;
}): Promise<PurchaseReceipt> {
  const { repo, lineRepo, id } = params;
  const doc = await repo.findOne({ where: { id, isActive: true } });
  if (!doc) throw new NotFoundException('Kirim hujjati topilmadi');

  doc.lines = await lineRepo.find({
    where: { purchaseReceiptId: id, isActive: true },
    order: { id: 'ASC' },
  });
  return doc;
}
