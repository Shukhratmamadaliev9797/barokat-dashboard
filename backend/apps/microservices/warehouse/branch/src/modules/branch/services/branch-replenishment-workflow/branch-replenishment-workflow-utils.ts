import { FulfillBranchReplenishmentRequestDto } from '../../dto/fulfill-branch-replenishment-request.dto';

export function buildFulfilledQuantityMap(
  dto: FulfillBranchReplenishmentRequestDto,
): Map<number, number> {
  const result = new Map<number, number>();
  for (const row of dto.lines ?? []) {
    const variantId = Number(row.bookVariantId);
    const qty = Number(row.fulfilledQuantity);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isInteger(qty) || qty <= 0) continue;
    result.set(variantId, qty);
  }
  return result;
}

export function toMoney(value: number): string {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) return '0.00';
  return numeric.toFixed(2);
}

export function normalizeActorUserId(
  value: string | null | undefined,
): string | null {
  if (typeof value !== 'string') return null;
  const normalized = value.trim();
  return normalized.length > 0 ? normalized : null;
}
