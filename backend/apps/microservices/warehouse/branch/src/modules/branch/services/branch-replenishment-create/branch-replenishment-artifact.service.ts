import {
  RecreateApprovedArtifactsParams,
  BranchTxQuery,
} from './branch-replenishment-create.types';
import { ensureBranchFinancialAccountIdForReplenishment } from './branch-replenishment-price.service';

export async function safeDeleteByRequestId(
  tx: { query: (sql: string, params?: unknown[]) => Promise<unknown> },
  table: string,
  whereSql: string,
  requestId: number,
): Promise<void> {
  try {
    await tx.query(`DELETE FROM ${table} WHERE ${whereSql}`, [requestId]);
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: string }).code ?? '')
        : '';
    if (code === '42P01') return;
    throw error;
  }
}

export async function recreateApprovedReplenishmentArtifacts(
  tx: BranchTxQuery,
  params: RecreateApprovedArtifactsParams,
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
    new Set(
      lines
        .map((line) => Number(line.bookVariantId))
        .filter((v) => Number.isInteger(v) && v > 0),
    ),
  );
  const latestCosts = await tx.query<{
    bookVariantId: number | string;
    costPrice: number | string;
    supplierPrice: number | string;
  }>(
    `SELECT DISTINCT ON (sl.book_variant_id)
        sl.book_variant_id AS "bookVariantId",
        COALESCE(sl.cost_price, 0) AS "costPrice",
        COALESCE(sl.supplier_price, sl.cost_price, 0) AS "supplierPrice"
     FROM stock_lot sl
     INNER JOIN stock_lot_ownership slo
       ON slo.stock_lot_id = sl.id
      AND slo."isActive" = true
      AND slo.owner_type = 'warehouse'
      AND slo.owner_id = $1
     WHERE sl."isActive" = true
       AND sl.book_variant_id = ANY($2::int[])
     ORDER BY sl.book_variant_id, sl.received_at DESC, sl.id DESC`,
    [params.sourceWarehouseId, variantIds],
  );
  const costMap = new Map<
    number,
    { costPrice: number; supplierPrice: number }
  >();
  for (const row of latestCosts) {
    const variantId = Number(row.bookVariantId);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    costMap.set(variantId, {
      costPrice: Number(row.costPrice ?? 0),
      supplierPrice: Number(row.supplierPrice ?? row.costPrice ?? 0),
    });
  }

  let totalDebt = 0;
  for (const line of lines) {
    const variantId = Number(line.bookVariantId);
    const qty = Number(line.approvedQuantity ?? line.requestedQuantity ?? 0);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isInteger(qty) || qty <= 0) continue;
    const unitCost = Number(costMap.get(variantId)?.costPrice ?? 0);
    if (!Number.isFinite(unitCost) || unitCost <= 0) continue;
    totalDebt += unitCost * qty;
  }

  if (totalDebt > 0) {
    const accountId = await ensureBranchFinancialAccountIdForReplenishment(
      tx,
      params.branchId,
    );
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
    await insertTransferProfitSnapshot(tx, params, line, costMap);
  }
}

async function insertTransferProfitSnapshot(
  tx: BranchTxQuery,
  params: RecreateApprovedArtifactsParams,
  line: {
    id: number | string;
    bookVariantId: number | string;
    requestedQuantity: number | string;
    approvedQuantity: number | string | null;
    transferUnitPrice: number | string | null;
  },
  costMap: Map<number, { costPrice: number; supplierPrice: number }>,
) {
  const requestLineId = Number(line.id);
  const variantId = Number(line.bookVariantId);
  const qty = Number(line.approvedQuantity ?? line.requestedQuantity ?? 0);
  if (!Number.isInteger(requestLineId) || requestLineId <= 0) return;
  if (!Number.isInteger(variantId) || variantId <= 0) return;
  if (!Number.isFinite(qty) || qty <= 0) return;

  const warehouseUnitCost = Number(costMap.get(variantId)?.supplierPrice ?? 0);
  const branchUnitSalePrice = Number(line.transferUnitPrice ?? 0);
  const totalCost = Number((qty * warehouseUnitCost).toFixed(2));
  const totalSale = Number((qty * branchUnitSalePrice).toFixed(2));
  const transferProfit = Number((totalSale - totalCost).toFixed(2));

  const productRows = await tx.query<{ productName: string | null }>(
    `SELECT COALESCE(
        NULLIF(b.product_name, ''),
        NULLIF(b.title, ''),
        NULLIF(bv.code::text, ''),
        NULLIF(bv.barcode, '')
      ) AS "productName"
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
      Number.isFinite(warehouseUnitCost)
        ? Number(warehouseUnitCost.toFixed(2))
        : 0,
      Number.isFinite(branchUnitSalePrice)
        ? Number(branchUnitSalePrice.toFixed(2))
        : 0,
      totalCost,
      totalSale,
      transferProfit,
    ],
  );
}
