import type {
  BranchInventoryResponseDto,
  BranchResponseDto,
} from '../dto/branch-response.dto';
import type { BranchInventory } from '../entities/branch-inventory.entity';
import type { Branch } from '../entities/branch.entity';

export function toBranchResponse(
  item: Branch,
  inventoryCount = 0,
): BranchResponseDto {
  return {
    id: item.id,
    name: item.name,
    branchDocument: item.branchDocument,
    status: item.status,
    phoneNumber: item.phoneNumber ?? null,
    email: item.email ?? null,
    addressLine1: item.addressLine1,
    city: item.city ?? null,
    region: item.region ?? null,
    notes: item.notes ?? null,
    archivedAt: item.archivedAt ?? null,
    archivedBy: item.archivedBy ?? null,
    archiveReason: item.archiveReason ?? null,
    inventoryCount,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export function toBranchInventoryResponse(
  item: BranchInventory,
): BranchInventoryResponseDto {
  return {
    id: item.id,
    branchId: item.branchId,
    bookVariantId: item.bookVariantId,
    inventoryType: item.inventoryType,
    onHandQuantity: item.onHandQuantity,
    reservedQuantity: item.reservedQuantity,
    warehousePurchasePrice: Number(item.warehousePurchasePrice ?? 0),
    sellingPrice: item.sellingPrice == null ? null : Number(item.sellingPrice),
    lastMovementAt: item.lastMovementAt ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
