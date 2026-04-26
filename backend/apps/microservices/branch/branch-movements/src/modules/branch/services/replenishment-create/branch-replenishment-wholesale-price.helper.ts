import { BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';

export async function resolveWholesalePrices(
  requestRepo: Repository<BranchReplenishmentRequest>,
  sourceWarehouseId: number,
  variantIds: number[],
): Promise<Map<number, number>> {
  if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
    throw new BadRequestException('sourceWarehouseId must be a positive integer');
  }
  if (variantIds.length === 0) return new Map<number, number>();

  const rows = await requestRepo.manager.query<
    Array<{ bookVariantId: number | string; wholesalePrice: number | string | null }>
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
