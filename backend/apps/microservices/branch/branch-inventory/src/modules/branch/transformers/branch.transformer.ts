import type { BranchInventoryResponseDto, BranchResponseDto } from '../dto/branch-response.dto';
import type { BranchInventory } from '../entities/branch-inventory.entity';
import type { Branch } from '../entities/branch.entity';

export function toBranchResponse(item: Branch, inventoryCount = 0): BranchResponseDto {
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
    inventoryCount,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}

export function toBranchInventoryResponse(item: BranchInventory): BranchInventoryResponseDto {
  const resolvedSalePrice =
    item.salePrice == null
      ? item.sellingPrice == null
        ? null
        : Number(item.sellingPrice)
      : Number(item.salePrice);

  return {
    id: item.id,
    branchId: item.branchId,
    bookVariantId: item.bookVariantId,
    onHandQuantity: item.onHandQuantity,
    reservedQuantity: item.reservedQuantity,
    warehousePurchasePrice: Number(item.warehousePurchasePrice ?? 0),
    sellingPrice: resolvedSalePrice,
    salePrice: resolvedSalePrice,
    retailPrice: item.retailPrice == null ? null : Number(item.retailPrice),
    lastMovementAt: item.lastMovementAt ?? null,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  };
}
