import { ensureBranchFinancialAccountId } from './branch-replenishment-db.helper';

type QueryRunner = { query: <T = unknown>(sql: string, params?: unknown[]) => Promise<T[]> };

type RecreateParams = {
  requestId: number;
  requestNumber: string;
  branchId: number;
  sourceWarehouseId: number;
  actorUserId: string;
  approvedByUserId?: string;
  approvedAt: Date;
};

export async function recreateApprovedArtifacts(
  tx: QueryRunner,
  params: RecreateParams,
): Promise<void> {
  const lines = await tx.query<{
    id: number | string;
    bookVariantId: number | string;
    requestedQuantity: number | string;
    approvedQuantity: number | string | null;
    transferUnitPrice: number | string | null;
  }>(
    `SELECT id,
            book_variant_id AS "bookVariantId",
            requested_quantity AS "requestedQuantity",
            approved_quantity AS "approvedQuantity",
            transfer_unit_price AS "transferUnitPrice"
     FROM branch_replenishment_request_line
     WHERE request_id = $1`,
    [params.requestId],
  );
  if (lines.length === 0) return;

  const variantIds = Array.from(
    new Set(lines.map((line) => Number(line.bookVariantId)).filter((id) => Number.isInteger(id) && id > 0)),
  );
  const costMap = await loadLatestCosts(tx, params.sourceWarehouseId, variantIds);
  const totalDebt = computeTotalDebt(lines, costMap);

  if (totalDebt > 0) {
    const accountId = await ensureBranchFinancialAccountId(tx, params.branchId);
    await tx.query(
      `INSERT INTO financial_transaction
        (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
         payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
         "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES
        ($1, 'KIRIM', 'DEBIT', $2, 'UZS', 1, $2,
         'TRANSFER', $3, 'branch_replenishment', $4, NOW(), $5,
         true, NOW(), NOW(), $6)`,
      [
        accountId,
        Number(totalDebt.toFixed(2)).toFixed(2),
        params.requestId,
        params.branchId,
        `Fillial buyurtmasi #${params.requestNumber} tahrirlandi (tasdiqlangan)`,
        params.approvedByUserId?.trim() || params.actorUserId || 'system',
      ],
    );
  }

  for (const line of lines) {
    await insertSnapshotRow(tx, params, line, costMap);
  }
}

async function loadLatestCosts(tx: QueryRunner, warehouseId: number, variantIds: number[]) {
  const rows = await tx.query<{
    bookVariantId: number | string;
    costPrice: number | string;
    supplierPrice: number | string;
    wholesalePrice: number | string;
  }>(
    `SELECT DISTINCT ON (sl.book_variant_id)
        sl.book_variant_id AS "bookVariantId",
        COALESCE(sl.cost_price, 0) AS "costPrice",
        COALESCE(sl.supplier_price, sl.cost_price, 0) AS "supplierPrice",
        COALESCE(sl.wholesale_price, sl.cost_price, 0) AS "wholesalePrice"
     FROM stock_lot sl
     INNER JOIN stock_lot_ownership slo
       ON slo.stock_lot_id = sl.id
      AND slo."isActive" = true
      AND slo.owner_type = 'warehouse'
      AND slo.owner_id = $1
     WHERE sl."isActive" = true
       AND sl.book_variant_id = ANY($2::int[])
     ORDER BY sl.book_variant_id, sl.received_at DESC, sl.id DESC`,
    [warehouseId, variantIds],
  );

  const map = new Map<number, { costPrice: number; supplierPrice: number; wholesalePrice: number }>();
  for (const row of rows) {
    const variantId = Number(row.bookVariantId);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    map.set(variantId, {
      costPrice: Number(row.costPrice ?? 0),
      supplierPrice: Number(row.supplierPrice ?? row.costPrice ?? 0),
      wholesalePrice: Number(row.wholesalePrice ?? row.costPrice ?? 0),
    });
  }
  return map;
}

function computeTotalDebt(
  lines: Array<{ bookVariantId: number | string; requestedQuantity: number | string; approvedQuantity: number | string | null; transferUnitPrice: number | string | null }>,
  costMap: Map<number, { costPrice: number; wholesalePrice: number }>,
): number {
  let total = 0;
  for (const line of lines) {
    const variantId = Number(line.bookVariantId);
    const qty = Number(line.approvedQuantity ?? line.requestedQuantity ?? 0);
    if (!Number.isInteger(variantId) || variantId <= 0 || !Number.isInteger(qty) || qty <= 0) continue;
    const unit = Number(line.transferUnitPrice ?? costMap.get(variantId)?.wholesalePrice ?? costMap.get(variantId)?.costPrice ?? 0);
    if (Number.isFinite(unit) && unit > 0) total += unit * qty;
  }
  return total;
}

async function insertSnapshotRow(
  tx: QueryRunner,
  params: RecreateParams,
  line: {
    id: number | string;
    bookVariantId: number | string;
    requestedQuantity: number | string;
    approvedQuantity: number | string | null;
    transferUnitPrice: number | string | null;
  },
  costMap: Map<number, { supplierPrice: number }>,
): Promise<void> {
  const requestLineId = Number(line.id);
  const variantId = Number(line.bookVariantId);
  const qty = Number(line.approvedQuantity ?? line.requestedQuantity ?? 0);
  if (!Number.isInteger(requestLineId) || !Number.isInteger(variantId) || qty <= 0) return;

  const warehouseUnitCost = Number(costMap.get(variantId)?.supplierPrice ?? 0);
  const branchUnitSalePrice = Number(line.transferUnitPrice ?? 0);
  const totalCost = Number((qty * warehouseUnitCost).toFixed(2));
  const totalSale = Number((qty * branchUnitSalePrice).toFixed(2));
  const transferProfit = Number((totalSale - totalCost).toFixed(2));

  const productRows = await tx.query<{ productName: string | null }>(
    `SELECT COALESCE(NULLIF(b.product_name, ''), NULLIF(b.title, ''), NULLIF(bv.code::text, ''), NULLIF(bv.barcode, '')) AS "productName"
     FROM book_variant bv
     LEFT JOIN book b ON b.id = bv.book_id
     WHERE bv.id = $1
     LIMIT 1`,
    [variantId],
  );
  const productName = productRows[0]?.productName ?? null;

  await tx.query(
    `INSERT INTO transfer_profit_snapshot
      (transfer_date, request_id, request_number, request_line_id, branch_id, book_variant_id,
       product_name, quantity, warehouse_unit_cost, branch_unit_sale_price, total_cost,
       total_sale, transfer_profit, status, is_active, updated_at)
     VALUES
      ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, 'approved', true, NOW())`,
    [
      params.approvedAt.toISOString(),
      params.requestId,
      params.requestNumber,
      requestLineId,
      params.branchId,
      variantId,
      productName,
      qty,
      Number.isFinite(warehouseUnitCost) ? Number(warehouseUnitCost.toFixed(2)) : 0,
      Number.isFinite(branchUnitSalePrice) ? Number(branchUnitSalePrice.toFixed(2)) : 0,
      totalCost,
      totalSale,
      transferProfit,
    ],
  );
}
