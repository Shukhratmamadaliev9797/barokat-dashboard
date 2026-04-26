import { BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchTxQuery } from './branch-replenishment-create.types';

export async function resolveReplenishmentWholesalePrices(
  requestRepo: Repository<BranchReplenishmentRequest>,
  sourceWarehouseId: number,
  variantIds: number[],
): Promise<Map<number, number>> {
  if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
    throw new BadRequestException(
      'sourceWarehouseId must be a positive integer',
    );
  }
  if (variantIds.length === 0) return new Map<number, number>();

  const rows = await requestRepo.manager.query<
    Array<{
      bookVariantId: number | string;
      wholesalePrice: number | string | null;
    }>
  >(
    `
    SELECT DISTINCT ON (sl.book_variant_id)
      sl.book_variant_id AS "bookVariantId",
      COALESCE(sl.wholesale_price, 0) AS "wholesalePrice"
    FROM stock_lot sl
    INNER JOIN stock_lot_ownership slo
      ON slo.stock_lot_id = sl.id
     AND slo."isActive" = true
     AND slo.owner_type = 'warehouse'
     AND slo.owner_id = $1
    WHERE sl."isActive" = true
      AND sl.book_variant_id = ANY($2::int[])
    ORDER BY sl.book_variant_id, sl.received_at DESC, sl.id DESC
    `,
    [sourceWarehouseId, variantIds],
  );

  const map = new Map<number, number>();
  for (const row of rows) {
    const variantId = Number(row.bookVariantId);
    const wholesalePrice = Number(row.wholesalePrice ?? 0);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isFinite(wholesalePrice) || wholesalePrice <= 0) continue;
    map.set(variantId, Number(wholesalePrice.toFixed(2)));
  }
  return map;
}

export async function ensureBranchFinancialAccountIdForReplenishment(
  tx: BranchTxQuery,
  branchId: number,
): Promise<number> {
  const inserted = await tx.query<{ id: number | string }>(
    `INSERT INTO financial_account
      (owner_type, owner_id, notes, "isActive", "createdAt", "updatedAt")
     VALUES
      ('branch', $1, 'Auto-created for branch akt-sverka', true, NOW(), NOW())
     ON CONFLICT DO NOTHING
     RETURNING id`,
    [branchId],
  );
  const insertedId = Number(inserted[0]?.id ?? 0);
  if (insertedId > 0) return insertedId;

  const rows = await tx.query<{ id: number | string }>(
    `SELECT id
     FROM financial_account
     WHERE owner_type = 'branch'
       AND owner_id = $1
       AND "isActive" = true
     ORDER BY id DESC
     LIMIT 1`,
    [branchId],
  );
  const existingId = Number(rows[0]?.id ?? 0);
  if (existingId > 0) return existingId;
  throw new BadRequestException(
    'Fillial uchun financial_account yaratib bo‘lmadi',
  );
}
