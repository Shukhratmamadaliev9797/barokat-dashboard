import { BadRequestException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { BranchWarehouseTransfer } from '../../entities/branch-warehouse-transfer.entity';

export async function resolveLatestTransferPrices(
  transferRepo: Repository<BranchWarehouseTransfer>,
  sourceWarehouseId: number,
  variantIds: number[],
): Promise<
  Map<
    number,
    {
      incomingUnitPrice: number;
      branchSalePrice: number;
      branchRetailPrice: number;
    }
  >
> {
  if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
    throw new BadRequestException(
      'sourceWarehouseId must be a positive integer',
    );
  }
  if (variantIds.length === 0) {
    return new Map<
      number,
      {
        incomingUnitPrice: number;
        branchSalePrice: number;
        branchRetailPrice: number;
      }
    >();
  }

  const rows = await transferRepo.manager.query<
    Array<{
      bookVariantId: number | string;
      incomingUnitPrice: number | string | null;
      branchSalePrice: number | string | null;
      branchRetailPrice: number | string | null;
    }>
  >(
    `
    SELECT DISTINCT ON (sl.book_variant_id)
      sl.book_variant_id AS "bookVariantId",
      COALESCE(sl.cost_price, 0) AS "incomingUnitPrice",
      COALESCE(sl.sale_price, 0) AS "branchSalePrice",
      COALESCE(sl.retail_price, 0) AS "branchRetailPrice"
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

  const map = new Map<
    number,
    {
      incomingUnitPrice: number;
      branchSalePrice: number;
      branchRetailPrice: number;
    }
  >();
  for (const row of rows) {
    const variantId = Number(row.bookVariantId);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;

    const incomingUnitPrice = Number(row.incomingUnitPrice ?? 0);
    const branchSalePrice = Number(row.branchSalePrice ?? 0);
    const branchRetailPrice = Number(row.branchRetailPrice ?? 0);

    map.set(variantId, {
      incomingUnitPrice: Number.isFinite(incomingUnitPrice)
        ? Number(incomingUnitPrice.toFixed(2))
        : 0,
      branchSalePrice: Number.isFinite(branchSalePrice)
        ? Number(branchSalePrice.toFixed(2))
        : 0,
      branchRetailPrice: Number.isFinite(branchRetailPrice)
        ? Number(branchRetailPrice.toFixed(2))
        : 0,
    });
  }
  return map;
}
