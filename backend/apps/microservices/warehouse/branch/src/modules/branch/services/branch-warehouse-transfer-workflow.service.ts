import { BadRequestException, Injectable } from '@nestjs/common';
import { BranchWarehouseTransferResponseDto } from '../dto/branch-warehouse-transfer-response.dto';
import { CancelBranchWarehouseTransferDto } from '../dto/cancel-branch-warehouse-transfer.dto';
import { toBranchWarehouseTransferResponse } from '../transformers/branch-warehouse-transfer.transformer';
import { BranchWarehouseTransferLine } from '../entities/branch-warehouse-transfer-line.entity';
import { BranchWarehouseTransfer } from '../entities/branch-warehouse-transfer.entity';
import { BranchWarehouseTransferBaseService } from './branch-warehouse-transfer-base.service';
import { BranchInventory } from '../entities/branch-inventory.entity';
import {
  postTransferCancelReverseDebt,
  restoreTransferSourceStockLots,
} from './branch-warehouse-transfer-workflow.helpers';

@Injectable()
export class BranchWarehouseTransferWorkflowService extends BranchWarehouseTransferBaseService {
  async deliver(id: number): Promise<BranchWarehouseTransferResponseDto> {
    const row = await this.findTransferOrFail(id);
    this.ensureStatus(row, ['transferred'], 'deliver');
    const updated = await this.transferRepo.manager.transaction(async (tx) => {
      const transferRepo = tx.getRepository(BranchWarehouseTransfer);
      const lineRepo = tx.getRepository(BranchWarehouseTransferLine);
      const inventoryRepo = tx.getRepository(BranchInventory);

      const txRow = await transferRepo.findOne({
        where: { id: row.id, isActive: true },
      });
      if (!txRow) {
        throw new BadRequestException(
          'Warehouse transfer not found during deliver',
        );
      }
      this.ensureStatus(txRow, ['transferred'], 'deliver');

      const lines = await lineRepo.find({
        where: { transferId: txRow.id, isActive: true },
        order: { id: 'ASC' },
      });

      for (const line of lines) {
        const quantity = Number(line.quantity ?? 0);
        if (!Number.isInteger(quantity) || quantity <= 0) continue;

        const normalizedWarehousePurchasePrice = Number(
          Math.max(0, Number(line.incomingUnitPrice ?? 0)).toFixed(2),
        ).toFixed(2);
        const branchSalePrice = Number(line.branchSalePrice ?? 0);
        const branchRetailPrice = Number(line.branchRetailPrice ?? 0);

        let inventory = await inventoryRepo.findOne({
          where: {
            branchId: txRow.branchId,
            bookVariantId: line.bookVariantId,
            inventoryType: 'transfer',
            warehousePurchasePrice: normalizedWarehousePurchasePrice,
            isActive: true,
          },
        });

        if (!inventory) {
          inventory = inventoryRepo.create({
            branchId: txRow.branchId,
            bookVariantId: line.bookVariantId,
            inventoryType: 'transfer',
            onHandQuantity: quantity,
            reservedQuantity: 0,
            warehousePurchasePrice: normalizedWarehousePurchasePrice,
            sellingPrice:
              branchSalePrice > 0
                ? Number(branchSalePrice.toFixed(2)).toFixed(2)
                : null,
            salePrice:
              branchSalePrice > 0
                ? Number(branchSalePrice.toFixed(2)).toFixed(2)
                : null,
            retailPrice:
              branchRetailPrice > 0
                ? Number(branchRetailPrice.toFixed(2)).toFixed(2)
                : null,
          });
        } else {
          inventory.onHandQuantity =
            Number(inventory.onHandQuantity ?? 0) + quantity;
          if (branchSalePrice > 0) {
            const normalizedSalePrice = Number(
              branchSalePrice.toFixed(2),
            ).toFixed(2);
            inventory.sellingPrice = normalizedSalePrice;
            inventory.salePrice = normalizedSalePrice;
          }
          if (branchRetailPrice > 0) {
            inventory.retailPrice = Number(
              branchRetailPrice.toFixed(2),
            ).toFixed(2);
          }
        }

        inventory.lastMovementAt = new Date();
        await inventoryRepo.save(inventory);
      }

      txRow.status = 'delivered';
      return transferRepo.save(txRow);
    });

    const lines = await this.findLines(updated.id);
    return toBranchWarehouseTransferResponse(updated, lines);
  }

  async cancel(
    id: number,
    dto: CancelBranchWarehouseTransferDto,
  ): Promise<BranchWarehouseTransferResponseDto> {
    const row = await this.findTransferOrFail(id);
    this.ensureStatus(row, ['transferred'], 'cancel');

    const updated = await this.transferRepo.manager.transaction(async (tx) => {
      const transferRepo = tx.getRepository(BranchWarehouseTransfer);
      const lineRepo = tx.getRepository(BranchWarehouseTransferLine);

      const txRow = await transferRepo.findOne({
        where: { id: row.id, isActive: true },
      });
      if (!txRow) {
        throw new BadRequestException(
          'Warehouse transfer not found during cancel',
        );
      }
      this.ensureStatus(txRow, ['transferred'], 'cancel');

      const lines = await lineRepo.find({
        where: { transferId: txRow.id, isActive: true },
        order: { id: 'ASC' },
      });

      await restoreTransferSourceStockLots(
        tx,
        txRow.sourceWarehouseId,
        lines.map((line) => ({
          bookVariantId: Number(line.bookVariantId),
          quantity: Number(line.quantity),
        })),
      );
      await postTransferCancelReverseDebt(tx, txRow, lines);

      txRow.status = 'cancelled';
      if (dto.reason?.trim()) {
        txRow.notes = txRow.notes
          ? `${txRow.notes}\nCancelled reason: ${dto.reason.trim()}`
          : dto.reason.trim();
      }
      return transferRepo.save(txRow);
    });

    const lines = await this.findLines(updated.id);
    return toBranchWarehouseTransferResponse(updated, lines);
  }

  async archive(id: number): Promise<{ ok: true }> {
    const row = await this.findTransferOrFail(id);
    this.ensureStatus(row, ['cancelled'], 'archive');

    await this.transferRepo.manager.transaction(async (tx) => {
      const transferRepo = tx.getRepository(BranchWarehouseTransfer);
      const lineRepo = tx.getRepository(BranchWarehouseTransferLine);

      const txRow = await transferRepo.findOne({
        where: { id: row.id, isActive: true },
      });
      if (!txRow) {
        throw new BadRequestException(
          'Warehouse transfer not found during archive',
        );
      }

      txRow.isActive = false;
      txRow.deletedAt = new Date();
      await transferRepo.save(txRow);

      const lines = await lineRepo.find({
        where: { transferId: row.id, isActive: true },
      });
      for (const line of lines) {
        line.isActive = false;
        line.deletedAt = new Date();
      }
      if (lines.length > 0) {
        await lineRepo.save(lines);
      }
    });

    return { ok: true };
  }
}
