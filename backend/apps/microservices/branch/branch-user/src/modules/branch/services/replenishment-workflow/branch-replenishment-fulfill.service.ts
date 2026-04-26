import { BadRequestException, Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { FulfillBranchReplenishmentRequestDto } from '../../dto/fulfill-branch-replenishment-request.dto';
import { BranchInventory } from '../../entities/branch-inventory.entity';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchReplenishmentSnapshotService } from './branch-replenishment-snapshot.service';
import { BranchReplenishmentStockLotService } from './branch-replenishment-stock-lot.service';

@Injectable()
export class BranchReplenishmentFulfillService {
  constructor(
    private readonly stockLotService: BranchReplenishmentStockLotService,
    private readonly snapshotService: BranchReplenishmentSnapshotService,
  ) {}

  async execute(
    tx: EntityManager,
    requestId: number,
    dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<void> {
    const requestRepo = tx.getRepository(BranchReplenishmentRequest);
    const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);
    const inventoryRepo = tx.getRepository(BranchInventory);

    const txRequest = await requestRepo.findOne({
      where: { id: requestId, isActive: true },
    });
    if (!txRequest) {
      throw new BadRequestException('Replenishment request not found during fulfillment');
    }

    const lines = await lineRepo.find({
      where: { requestId, isActive: true },
      order: { id: 'ASC' },
    });
    const fulfilledMap = this.buildFulfilledQuantityMap(dto);
    const movements = lines.map((line) => {
      const fallback = line.approvedQuantity ?? line.requestedQuantity;
      const qty = fulfilledMap.get(line.bookVariantId) ?? fallback;
      if (!Number.isInteger(qty) || qty <= 0) {
        throw new BadRequestException(
          `Invalid fulfilled quantity for variant ${line.bookVariantId}`,
        );
      }
      return { line, qty };
    });

    const transferUnitPriceMap = await this.stockLotService.consumeSourceStockLots(
      tx,
      txRequest.sourceWarehouseId,
      txRequest.requestNumber,
      movements.map((item) => ({
        bookVariantId: item.line.bookVariantId,
        quantity: item.qty,
      })),
    );

    for (const item of movements) {
      const line = item.line;
      line.fulfilledQuantity = item.qty;
      const transferMeta = transferUnitPriceMap.get(Number(line.bookVariantId));
      const transferPriceRaw = transferMeta?.costPrice;
      const transferPrice = Number.isFinite(transferPriceRaw) ? Number(transferPriceRaw) : 0;
      const wholesalePriceRaw = transferMeta?.wholesalePrice;
      const wholesalePrice = Number.isFinite(wholesalePriceRaw)
        ? Number(wholesalePriceRaw)
        : transferPrice;
      const salePriceRaw = transferMeta?.salePrice;
      const salePrice = Number.isFinite(salePriceRaw) ? Number(salePriceRaw) : 0;
      const retailPriceRaw = transferMeta?.retailPrice;
      const retailPrice = Number.isFinite(retailPriceRaw) ? Number(retailPriceRaw) : 0;
      const supplierPriceRaw = transferMeta?.supplierPrice;
      const supplierPrice = Number.isFinite(supplierPriceRaw)
        ? Number(supplierPriceRaw)
        : transferPrice;

      let inventory = await inventoryRepo.findOne({
        where: {
          branchId: txRequest.branchId,
          bookVariantId: line.bookVariantId,
          isActive: true,
        },
      });
      const transferUnitPrice = wholesalePrice > 0 ? wholesalePrice : transferPrice;
      const unitProfit = Number((transferUnitPrice - supplierPrice).toFixed(2));
      const totalProfit = Number((unitProfit * item.qty).toFixed(2));
      const requestedBranchSaleRaw = Number(line.branchSaleUnitPrice ?? 0);
      const requestedBranchSale = Number.isFinite(requestedBranchSaleRaw)
        ? requestedBranchSaleRaw
        : 0;
      const resolvedBranchSalePrice =
        requestedBranchSale > 0 ? requestedBranchSale : salePrice > 0 ? salePrice : transferUnitPrice;

      line.warehouseUnitCost = toMoney(supplierPrice);
      line.transferUnitPrice = toMoney(transferUnitPrice);
      line.branchSaleUnitPrice =
        resolvedBranchSalePrice > 0 ? toMoney(resolvedBranchSalePrice) : null;
      line.transferProfitPerUnit = toMoney(unitProfit);
      line.transferProfitTotal = toMoney(totalProfit);

      if (!inventory) {
        inventory = inventoryRepo.create({
          branchId: txRequest.branchId,
          bookVariantId: line.bookVariantId,
          onHandQuantity: item.qty,
          reservedQuantity: 0,
          warehousePurchasePrice: toMoney(transferPrice),
          sellingPrice:
            resolvedBranchSalePrice > 0 ? toMoney(resolvedBranchSalePrice) : null,
          salePrice: resolvedBranchSalePrice > 0 ? toMoney(resolvedBranchSalePrice) : null,
          retailPrice: retailPrice > 0 ? toMoney(retailPrice) : null,
        });
      } else {
        inventory.onHandQuantity = Number(inventory.onHandQuantity ?? 0) + item.qty;
        if (transferPriceRaw !== undefined) {
          inventory.warehousePurchasePrice = toMoney(transferPrice);
        }
        if (resolvedBranchSalePrice > 0) {
          const normalizedSalePrice = toMoney(resolvedBranchSalePrice);
          inventory.sellingPrice = normalizedSalePrice;
          inventory.salePrice = normalizedSalePrice;
        }
        if (retailPrice > 0) {
          inventory.retailPrice = toMoney(retailPrice);
        }
      }

      inventory.lastMovementAt = new Date();
      await inventoryRepo.save(inventory);
    }

    await lineRepo.save(lines);
    txRequest.status = 'fulfilled';
    txRequest.fulfilledAt = new Date();
    await requestRepo.save(txRequest);
    await this.snapshotService.upsertTransferProfitSnapshots(
      tx,
      txRequest,
      lines,
      'fulfilled',
      txRequest.fulfilledAt ?? new Date(),
    );
  }

  private buildFulfilledQuantityMap(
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
}

function toMoney(value: number): string {
  const numeric = Number(value ?? 0);
  if (!Number.isFinite(numeric)) return '0.00';
  return numeric.toFixed(2);
}
