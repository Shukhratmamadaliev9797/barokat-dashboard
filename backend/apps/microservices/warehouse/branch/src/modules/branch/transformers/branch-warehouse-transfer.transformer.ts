import type {
  BranchWarehouseTransferLineResponseDto,
  BranchWarehouseTransferResponseDto,
} from '../dto/branch-warehouse-transfer-response.dto';
import type { BranchWarehouseTransferLine } from '../entities/branch-warehouse-transfer-line.entity';
import type { BranchWarehouseTransfer } from '../entities/branch-warehouse-transfer.entity';

export function toBranchWarehouseTransferLineResponse(
  item: BranchWarehouseTransferLine,
): BranchWarehouseTransferLineResponseDto {
  return {
    id: item.id,
    transferId: item.transferId,
    bookVariantId: item.bookVariantId,
    quantity: item.quantity,
    incomingUnitPrice: toNullableNumber(item.incomingUnitPrice),
    branchSalePrice: toNullableNumber(item.branchSalePrice),
    branchRetailPrice: toNullableNumber(item.branchRetailPrice),
    lineTotalIncoming: toNullableNumber(item.lineTotalIncoming),
  };
}

export function toBranchWarehouseTransferResponse(
  item: BranchWarehouseTransfer,
  lines: BranchWarehouseTransferLine[],
): BranchWarehouseTransferResponseDto {
  const normalizedLines = lines.map(toBranchWarehouseTransferLineResponse);
  const totalIncomingAmount = Number(
    normalizedLines
      .reduce((sum, line) => sum + Number(line.lineTotalIncoming ?? 0), 0)
      .toFixed(2),
  );

  return {
    id: item.id,
    transferNumber: item.transferNumber,
    branchId: item.branchId,
    sourceWarehouseId: item.sourceWarehouseId,
    status: item.status,
    createdByUserId: item.createdByUserId,
    createdAtWorkflow: item.createdAtWorkflow,
    notes: item.notes ?? null,
    lines: normalizedLines,
    totalIncomingAmount,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

function toNullableNumber(
  value: string | number | null | undefined,
): number | null {
  if (value == null) return null;
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return null;
  return Number(numeric.toFixed(2));
}
