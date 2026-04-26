import { BadRequestException } from '@nestjs/common';
import { BranchInventory } from '../../entities/branch-inventory.entity';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { FulfillBranchReplenishmentRequestDto } from '../../dto/fulfill-branch-replenishment-request.dto';
import {
  buildFulfilledQuantityMap,
  toMoney,
} from './branch-replenishment-workflow-utils';
import { consumeReplenishmentSourceStockLots } from './branch-replenishment-workflow-stock-consume.helper';
import { hasConsumedReplenishmentSourceStock } from './branch-replenishment-workflow-stock-restore.helper';

type TransferMeta = {
  costPrice: number;
  supplierPrice: number;
  wholesalePrice: number;
  salePrice: number;
  retailPrice: number;
};

export async function deliverReplenishmentRequestOperation(
  deps: {
    findRequestOrFail: (id: number) => Promise<any>;
    ensureStatus: (request: any, allowed: string[], action: string) => void;
    managerTransaction: (run: (tx: any) => Promise<void>) => Promise<void>;
    upsertTransferProfitSnapshots: (
      tx: any,
      request: BranchReplenishmentRequest,
      lines: BranchReplenishmentRequestLine[],
      status: 'approved' | 'delivered',
      transferDate: Date,
    ) => Promise<void>;
    findOneResponse: (id: number) => Promise<any>;
  },
  id: number,
  dto: FulfillBranchReplenishmentRequestDto,
) {
  const request = await deps.findRequestOrFail(id);
  deps.ensureStatus(request, ['approved'], 'deliver');

  await deps.managerTransaction(async (tx) => {
    const requestRepo = tx.getRepository(BranchReplenishmentRequest);
    const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);
    const inventoryRepo = tx.getRepository(BranchInventory);

    const txRequest = await requestRepo.findOne({
      where: { id: request.id, isActive: true },
    });
    if (!txRequest) {
      throw new BadRequestException(
        'Replenishment request not found during fulfillment',
      );
    }

    const lines = await lineRepo.find({
      where: { requestId: request.id, isActive: true },
      order: { id: 'ASC' },
    });
    const fulfilledMap = buildFulfilledQuantityMap(dto);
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

    const movementTimestamp = new Date();
    const movementActor =
      txRequest.approvedByUserId ?? txRequest.requestedByUserId ?? 'system';
    const alreadyConsumed = await hasConsumedReplenishmentSourceStock(
      tx,
      txRequest.id,
    );
    const transferUnitPriceMap: Map<number, TransferMeta> = alreadyConsumed
      ? new Map(
          movements.map((item) => {
            const supplier = Number(item.line.warehouseUnitCost ?? 0);
            const transfer = Number(item.line.transferUnitPrice ?? 0);
            const costPrice =
              Number.isFinite(supplier) && supplier > 0 ? supplier : 0;
            const wholesalePrice =
              Number.isFinite(transfer) && transfer > 0 ? transfer : costPrice;
            return [
              Number(item.line.bookVariantId),
              {
                costPrice,
                supplierPrice: costPrice,
                wholesalePrice,
                salePrice: 0,
                retailPrice: 0,
              },
            ] as const;
          }),
        )
      : await consumeReplenishmentSourceStockLots(
          tx,
          txRequest.sourceWarehouseId,
          {
            requestId: txRequest.id,
            requestNumber: txRequest.requestNumber,
            branchId: txRequest.branchId,
            movedAt: movementTimestamp,
            actorUserId: movementActor,
          },
          movements.map((item) => ({
            lineId: item.line.id,
            bookVariantId: item.line.bookVariantId,
            quantity: item.qty,
          })),
        );

    for (const item of movements) {
      const line = item.line;
      line.fulfilledQuantity = item.qty;
      const transferMeta = transferUnitPriceMap.get(Number(line.bookVariantId));
      const transferPrice = Number.isFinite(Number(transferMeta?.costPrice))
        ? Number(transferMeta?.costPrice)
        : 0;
      const wholesalePrice = Number.isFinite(
        Number(transferMeta?.wholesalePrice),
      )
        ? Number(transferMeta?.wholesalePrice)
        : transferPrice;
      const salePrice = Number.isFinite(Number(transferMeta?.salePrice))
        ? Number(transferMeta?.salePrice)
        : 0;
      const retailPrice = Number.isFinite(Number(transferMeta?.retailPrice))
        ? Number(transferMeta?.retailPrice)
        : 0;
      const supplierPrice = Number.isFinite(Number(transferMeta?.supplierPrice))
        ? Number(transferMeta?.supplierPrice)
        : transferPrice;

      const normalizedWarehousePurchasePrice = toMoney(transferPrice);
      let inventory = await inventoryRepo.findOne({
        where: {
          branchId: txRequest.branchId,
          bookVariantId: line.bookVariantId,
          inventoryType: 'sale',
          warehousePurchasePrice: normalizedWarehousePurchasePrice,
          isActive: true,
        },
      });
      const transferUnitPrice =
        wholesalePrice > 0 ? wholesalePrice : transferPrice;
      const unitProfit = Number((transferUnitPrice - supplierPrice).toFixed(2));
      const totalProfit = Number((unitProfit * item.qty).toFixed(2));

      line.warehouseUnitCost = toMoney(supplierPrice);
      line.transferUnitPrice = toMoney(transferUnitPrice);
      line.transferProfitPerUnit = toMoney(unitProfit);
      line.transferProfitTotal = toMoney(totalProfit);

      if (!inventory) {
        inventory = inventoryRepo.create({
          branchId: txRequest.branchId,
          bookVariantId: line.bookVariantId,
          inventoryType: 'sale',
          onHandQuantity: item.qty,
          reservedQuantity: 0,
          warehousePurchasePrice: normalizedWarehousePurchasePrice,
          sellingPrice: salePrice > 0 ? toMoney(salePrice) : null,
          salePrice: salePrice > 0 ? toMoney(salePrice) : null,
          retailPrice: retailPrice > 0 ? toMoney(retailPrice) : null,
        });
      } else {
        inventory.onHandQuantity =
          Number(inventory.onHandQuantity ?? 0) + item.qty;
        if (salePrice > 0) {
          const normalizedSalePrice = toMoney(salePrice);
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
    txRequest.status = 'delivered';
    txRequest.fulfilledAt = new Date();
    await requestRepo.save(txRequest);
    await deps.upsertTransferProfitSnapshots(
      tx,
      txRequest,
      lines,
      'delivered',
      txRequest.fulfilledAt ?? new Date(),
    );
  });

  return deps.findOneResponse(request.id);
}
