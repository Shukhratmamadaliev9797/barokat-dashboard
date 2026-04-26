import { BadRequestException } from '@nestjs/common';
import { CreateBranchWarehouseTransferDto } from '../../dto/create-branch-warehouse-transfer.dto';
import { UpdateBranchWarehouseTransferDto } from '../../dto/update-branch-warehouse-transfer.dto';

export type TransferLineGroup = {
  quantity: number;
  branchSalePrice?: number;
  branchRetailPrice?: number;
};

export function groupCreateTransferLines(
  dto: CreateBranchWarehouseTransferDto,
): Map<number, TransferLineGroup> {
  return groupTransferLines(dto.lines ?? []);
}

export function groupUpdateTransferLines(
  dto: UpdateBranchWarehouseTransferDto,
): Map<number, TransferLineGroup> {
  return groupTransferLines(dto.lines ?? []);
}

function groupTransferLines(
  lines: Array<{
    bookVariantId: number;
    quantity: number;
    branchSalePrice?: number;
    branchRetailPrice?: number;
  }>,
): Map<number, TransferLineGroup> {
  const grouped = new Map<number, TransferLineGroup>();
  for (const line of lines) {
    const variantId = Number(line.bookVariantId);
    const qty = Number(line.quantity);
    if (!Number.isInteger(variantId) || variantId <= 0) continue;
    if (!Number.isInteger(qty) || qty <= 0) continue;

    const current = grouped.get(variantId) ?? { quantity: 0 };
    current.quantity += qty;
    if (line.branchSalePrice != null) {
      current.branchSalePrice = Number(line.branchSalePrice);
    }
    if (line.branchRetailPrice != null) {
      current.branchRetailPrice = Number(line.branchRetailPrice);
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
