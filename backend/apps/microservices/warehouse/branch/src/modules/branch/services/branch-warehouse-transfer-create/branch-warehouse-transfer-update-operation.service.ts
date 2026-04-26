import { BadRequestException } from '@nestjs/common';
import { BranchWarehouseTransferResponseDto } from '../../dto/branch-warehouse-transfer-response.dto';
import { UpdateBranchWarehouseTransferDto } from '../../dto/update-branch-warehouse-transfer.dto';
import { BranchWarehouseTransferLine } from '../../entities/branch-warehouse-transfer-line.entity';
import { BranchWarehouseTransfer } from '../../entities/branch-warehouse-transfer.entity';
import { toBranchWarehouseTransferResponse } from '../../transformers/branch-warehouse-transfer.transformer';
import { postTransferredBranchTransferDebt } from './branch-warehouse-transfer-finance.service';
import { groupUpdateTransferLines } from './branch-warehouse-transfer-line-group.service';
import { resolveLatestTransferPrices } from './branch-warehouse-transfer-price.service';
import {
  consumeTransferSourceStockLots,
  restoreTransferSourceStockLotsForUpdate,
} from './branch-warehouse-transfer-stock.service';

type UpdateDeps = {
  findTransferOrFail: (id: number) => Promise<BranchWarehouseTransfer>;
  ensureStatus: (
    row: BranchWarehouseTransfer,
    allowed: Array<'transferred' | 'delivered' | 'cancelled'>,
    action: string,
  ) => void;
  ensureActiveBranch: (id: number) => Promise<unknown>;
  assertActiveBookVariants: (ids: number[]) => Promise<void>;
  transferRepo: any;
  findLines: (transferId: number) => Promise<BranchWarehouseTransferLine[]>;
};

export async function updateTransferredBranchWarehouseTransfer(
  deps: UpdateDeps,
  id: number,
  dto: UpdateBranchWarehouseTransferDto,
  actorUserId: string,
): Promise<BranchWarehouseTransferResponseDto> {
  const current = await deps.findTransferOrFail(id);
  deps.ensureStatus(current, ['transferred'], 'update');

  const targetBranchId = Number(dto.branchId ?? current.branchId);
  if (!Number.isInteger(targetBranchId) || targetBranchId <= 0) {
    throw new BadRequestException('branchId must be a positive integer');
  }
  await deps.ensureActiveBranch(targetBranchId);
  await deps.assertActiveBookVariants(
    (dto.lines ?? []).map((line) => line.bookVariantId),
  );

  const grouped = groupUpdateTransferLines(dto);
  const priceMap = await resolveLatestTransferPrices(
    deps.transferRepo,
    dto.sourceWarehouseId,
    [...grouped.keys()],
  );

  const updatedTransfer = await deps.transferRepo.manager.transaction(
    async (tx) => {
      const transferRepo = tx.getRepository(BranchWarehouseTransfer);
      const lineRepo = tx.getRepository(BranchWarehouseTransferLine);

      const transfer = await transferRepo.findOne({
        where: { id, isActive: true },
      });
      if (!transfer) throw new BadRequestException("O'tkazma topilmadi");
      deps.ensureStatus(transfer, ['transferred'], 'update');

      const oldLines = await lineRepo.find({
        where: { transferId: transfer.id, isActive: true },
        order: { id: 'ASC' },
      });

      await restoreTransferSourceStockLotsForUpdate(
        tx,
        Number(transfer.sourceWarehouseId),
        oldLines.map((line) => ({
          bookVariantId: Number(line.bookVariantId),
          quantity: Number(line.quantity),
        })),
      );

      await tx.query(
        `DELETE FROM financial_transaction
       WHERE reference_id = $1
         AND reference_type IN ('branch_replenishment', 'branch_warehouse_transfer')`,
        [id],
      );
      await tx.query(
        `DELETE FROM branch_warehouse_transfer_line WHERE transfer_id = $1`,
        [id],
      );

      transfer.branchId = targetBranchId;
      transfer.sourceWarehouseId = Number(dto.sourceWarehouseId);
      transfer.notes = dto.notes?.trim() || undefined;

      const rawLines = [...grouped.entries()].map(
        ([bookVariantId, groupedLine]) => {
          const defaultPrice = priceMap.get(bookVariantId) ?? {
            incomingUnitPrice: 0,
            branchSalePrice: 0,
            branchRetailPrice: 0,
          };
          const incomingUnitPrice = Number(defaultPrice.incomingUnitPrice || 0);
          const branchSalePrice =
            groupedLine.branchSalePrice != null
              ? Number(groupedLine.branchSalePrice)
              : Number(defaultPrice.branchSalePrice || 0);
          const branchRetailPrice =
            groupedLine.branchRetailPrice != null
              ? Number(groupedLine.branchRetailPrice)
              : Number(defaultPrice.branchRetailPrice || 0);

          return lineRepo.create({
            transferId: transfer.id,
            bookVariantId,
            quantity: groupedLine.quantity,
            incomingUnitPrice:
              incomingUnitPrice > 0 ? incomingUnitPrice.toFixed(2) : null,
            branchSalePrice:
              branchSalePrice > 0 ? branchSalePrice.toFixed(2) : null,
            branchRetailPrice:
              branchRetailPrice > 0 ? branchRetailPrice.toFixed(2) : null,
            lineTotalIncoming: null,
          });
        },
      );

      const stockPriceMap = await consumeTransferSourceStockLots(
        tx,
        Number(dto.sourceWarehouseId),
        transfer.transferNumber,
        rawLines.map((line) => ({
          bookVariantId: Number(line.bookVariantId),
          quantity: Number(line.quantity),
        })),
      );

      for (const line of rawLines) {
        const qty = Number(line.quantity ?? 0);
        if (!Number.isInteger(qty) || qty <= 0) continue;
        const stockPrice = stockPriceMap.get(Number(line.bookVariantId));
        if (stockPrice && stockPrice > 0) {
          line.incomingUnitPrice = stockPrice.toFixed(2);
        }
        const incomingUnitPrice = Number(line.incomingUnitPrice ?? 0);
        const lineTotalIncoming = Number((incomingUnitPrice * qty).toFixed(2));
        line.lineTotalIncoming =
          lineTotalIncoming > 0 ? lineTotalIncoming.toFixed(2) : null;
      }

      await lineRepo.save(rawLines);
      await postTransferredBranchTransferDebt(
        tx,
        transfer,
        rawLines,
        actorUserId,
      );
      return transferRepo.save(transfer);
    },
  );

  const updatedLines = await deps.findLines(updatedTransfer.id);
  return toBranchWarehouseTransferResponse(updatedTransfer, updatedLines);
}
