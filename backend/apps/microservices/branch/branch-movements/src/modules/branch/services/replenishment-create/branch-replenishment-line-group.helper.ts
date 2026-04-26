export type ReplenishmentLineInput = {
  bookVariantId: number;
  requestedQuantity: number;
  transferUnitPrice?: number;
  branchSaleUnitPrice?: number;
};

export type ReplenishmentGroupedLine = {
  quantity: number;
  transferUnitPrice?: number;
  branchSaleUnitPrice?: number;
};

export function groupReplenishmentLines(
  lines: ReplenishmentLineInput[],
): Map<number, ReplenishmentGroupedLine> {
  const grouped = new Map<number, ReplenishmentGroupedLine>();
  for (const line of lines) {
    const variantId = Number(line.bookVariantId);
    const qty = Number(line.requestedQuantity);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isInteger(qty) || qty <= 0) continue;

    const current = grouped.get(variantId) ?? { quantity: 0 };
    current.quantity += qty;
    if (line.transferUnitPrice != null && Number.isFinite(line.transferUnitPrice)) {
      current.transferUnitPrice = Number(Math.max(0, line.transferUnitPrice).toFixed(2));
    }
    if (line.branchSaleUnitPrice != null && Number.isFinite(line.branchSaleUnitPrice)) {
      current.branchSaleUnitPrice = Number(Math.max(0, line.branchSaleUnitPrice).toFixed(2));
    }
    grouped.set(variantId, current);
  }
  return grouped;
}
