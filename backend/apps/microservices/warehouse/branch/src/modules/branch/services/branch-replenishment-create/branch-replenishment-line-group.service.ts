import { BadRequestException } from '@nestjs/common';
import { CreateBranchReplenishmentRequestDto } from '../../dto/create-branch-replenishment-request.dto';
import { UpdateBranchReplenishmentRequestDto } from '../../dto/update-branch-replenishment-request.dto';

export function buildCreateReplenishmentLineGroup(
  dto: CreateBranchReplenishmentRequestDto,
): Map<number, { quantity: number }> {
  const grouped = new Map<number, { quantity: number }>();
  for (const line of dto.lines ?? []) {
    const variantId = Number(line.bookVariantId);
    const qty = Number(line.requestedQuantity);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isInteger(qty) || qty <= 0) continue;
    const current = grouped.get(variantId) ?? {
      quantity: 0,
    };
    current.quantity += qty;
    grouped.set(variantId, current);
  }
  if (grouped.size === 0) {
    throw new BadRequestException(
      'At least one line with positive quantity is required',
    );
  }
  return grouped;
}

export function buildUpdateReplenishmentLineGroup(
  dto: UpdateBranchReplenishmentRequestDto,
): Map<number, { quantity: number; transferUnitPrice?: number }> {
  const grouped = new Map<
    number,
    { quantity: number; transferUnitPrice?: number }
  >();
  for (const line of dto.lines ?? []) {
    const variantId = Number(line.bookVariantId);
    const qty = Number(line.requestedQuantity);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isInteger(qty) || qty <= 0) continue;
    const current = grouped.get(variantId) ?? { quantity: 0 };
    current.quantity += qty;
    if (
      line.transferUnitPrice != null &&
      Number.isFinite(Number(line.transferUnitPrice)) &&
      Number(line.transferUnitPrice) >= 0
    ) {
      current.transferUnitPrice = Number(
        Number(line.transferUnitPrice).toFixed(2),
      );
    }
    grouped.set(variantId, current);
  }
  if (grouped.size === 0) {
    throw new BadRequestException(
      'At least one line with positive quantity is required',
    );
  }
  return grouped;
}
