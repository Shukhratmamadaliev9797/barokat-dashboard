import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { BranchInventory } from '../../entities/branch-inventory.entity';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';

type PriceMeta = {
  costPrice: number;
  supplierPrice: number;
  wholesalePrice: number;
  salePrice: number;
  retailPrice: number;
};

@Injectable()
export class BranchReplenishmentLineOperationsService {
  buildFulfilledQuantityMap(
    lines?: Array<{ bookVariantId?: number; fulfilledQuantity?: number }>,
  ) {
    const result = new Map<number, number>();
    for (const row of lines ?? []) {
      const variantId = Number(row.bookVariantId);
      const qty = Number(row.fulfilledQuantity);
      if (!Number.isInteger(variantId) || variantId <= 0) continue;
      if (!Number.isInteger(qty) || qty <= 0) continue;
      result.set(variantId, qty);
    }
    return result;
  }

  applyApprovedPricingToLines(
    movements: Array<{ line: BranchReplenishmentRequestLine; qty: number }>,
    transferUnitPriceMap: Map<number, PriceMeta>,
  ): void {
    for (const item of movements) {
      const line = item.line;
      const transferMeta = transferUnitPriceMap.get(Number(line.bookVariantId));
      const transferPrice = Number(transferMeta?.costPrice ?? 0);
      const wholesalePrice = Number(transferMeta?.wholesalePrice ?? transferPrice);
      const supplierPrice = Number(transferMeta?.supplierPrice ?? transferPrice);
      const transferUnitPrice = wholesalePrice > 0 ? wholesalePrice : transferPrice;
      const unitProfit = Number((transferUnitPrice - supplierPrice).toFixed(2));
      const totalProfit = Number((unitProfit * item.qty).toFixed(2));

      line.warehouseUnitCost = toMoney(supplierPrice);
      line.transferUnitPrice = toMoney(transferUnitPrice);
      line.transferProfitPerUnit = toMoney(unitProfit);
      line.transferProfitTotal = toMoney(totalProfit);
    }
  }

  async applyDeliveredToBranchInventory(
    inventoryRepo: Repository<BranchInventory>,
    branchId: number,
    movements: Array<{ line: BranchReplenishmentRequestLine; qty: number }>,
  ): Promise<void> {
    for (const item of movements) {
      const line = item.line;
      line.fulfilledQuantity = item.qty;
      const branchPurchasePrice = toMoney(Number(line.transferUnitPrice ?? line.warehouseUnitCost ?? 0));
      const branchSalePriceRaw = Number(line.branchSaleUnitPrice ?? line.transferUnitPrice ?? 0);
      const branchSalePrice = Number.isFinite(branchSalePriceRaw) && branchSalePriceRaw > 0
        ? toMoney(branchSalePriceRaw)
        : null;

      let inventory = await inventoryRepo.findOne({
        where: { branchId, bookVariantId: line.bookVariantId, isActive: true },
      });

      if (!inventory) {
        inventory = inventoryRepo.create({
          branchId,
          bookVariantId: line.bookVariantId,
          onHandQuantity: item.qty,
          reservedQuantity: 0,
          warehousePurchasePrice: branchPurchasePrice,
          sellingPrice: branchSalePrice,
          salePrice: branchSalePrice,
        });
      } else {
        inventory.onHandQuantity = Number(inventory.onHandQuantity ?? 0) + item.qty;
        inventory.warehousePurchasePrice = branchPurchasePrice;
        if (branchSalePrice) {
          inventory.sellingPrice = branchSalePrice;
          inventory.salePrice = branchSalePrice;
        }
      }
      inventory.lastMovementAt = new Date();
      await inventoryRepo.save(inventory);
    }
  }

  assertValidMovement(variantId: number, qty: number, label: string): void {
    if (!Number.isInteger(qty) || qty <= 0) {
      throw new BadRequestException(`Invalid ${label} quantity for variant ${variantId}`);
    }
  }
}

function toMoney(value: number): string {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric)) return '0.00';
  return numeric.toFixed(2);
}
