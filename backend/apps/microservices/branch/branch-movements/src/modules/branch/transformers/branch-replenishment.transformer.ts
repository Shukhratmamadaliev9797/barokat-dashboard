import type {
  BranchReplenishmentRequestLineResponseDto,
  BranchReplenishmentRequestResponseDto,
} from '../dto/branch-replenishment-response.dto';
import type { BranchReplenishmentRequestLine } from '../entities/branch-replenishment-request-line.entity';
import type { BranchReplenishmentRequest } from '../entities/branch-replenishment-request.entity';

export function toBranchReplenishmentLineResponse(
  item: BranchReplenishmentRequestLine,
): BranchReplenishmentRequestLineResponseDto {
  return {
    id: item.id,
    requestId: item.requestId,
    bookVariantId: item.bookVariantId,
    requestedQuantity: item.requestedQuantity,
    approvedQuantity: item.approvedQuantity ?? null,
    fulfilledQuantity: item.fulfilledQuantity ?? null,
    warehouseUnitCost: toNullableNumber(item.warehouseUnitCost),
    transferUnitPrice: toNullableNumber(item.transferUnitPrice),
    branchSaleUnitPrice: toNullableNumber(item.branchSaleUnitPrice),
    transferProfitPerUnit: toNullableNumber(item.transferProfitPerUnit),
    transferProfitTotal: toNullableNumber(item.transferProfitTotal),
  };
}

export function toBranchReplenishmentResponse(
  item: BranchReplenishmentRequest,
  lines: BranchReplenishmentRequestLine[],
): BranchReplenishmentRequestResponseDto {
  return {
    id: item.id,
    requestNumber: item.requestNumber,
    branchId: item.branchId,
    sourceWarehouseId: item.sourceWarehouseId,
    status: item.status,
    originType: item.originType,
    requestedByUserId: item.requestedByUserId,
    requestedByBranchUserId: item.requestedByBranchUserId ?? null,
    createdByWarehouseUserId: item.createdByWarehouseUserId ?? null,
    approvedByUserId: item.approvedByUserId ?? null,
    requestedAt: item.requestedAt,
    approvedAt: item.approvedAt ?? null,
    fulfilledAt: item.fulfilledAt ?? null,
    notes: item.notes ?? null,
    lines: lines.map(toBranchReplenishmentLineResponse),
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

function toNullableNumber(value: string | number | null | undefined): number | null {
  if (value == null) return null;
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return null;
  return Number(numeric.toFixed(2));
}
