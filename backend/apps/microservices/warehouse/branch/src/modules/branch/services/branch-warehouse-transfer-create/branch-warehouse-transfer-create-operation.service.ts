import { BadRequestException } from '@nestjs/common';
import { BranchWarehouseTransferResponseDto } from '../../dto/branch-warehouse-transfer-response.dto';
import { CreateBranchWarehouseTransferDto } from '../../dto/create-branch-warehouse-transfer.dto';
import { BranchWarehouseTransferLine } from '../../entities/branch-warehouse-transfer-line.entity';
import { BranchWarehouseTransfer } from '../../entities/branch-warehouse-transfer.entity';
import { buildNextBranchWarehouseTransferNumber } from '../../helpers/branch-warehouse-transfer-number.helper';
import { toBranchWarehouseTransferResponse } from '../../transformers/branch-warehouse-transfer.transformer';
import { postTransferredBranchTransferDebt } from './branch-warehouse-transfer-finance.service';
import { groupCreateTransferLines } from './branch-warehouse-transfer-line-group.service';
import { resolveLatestTransferPrices } from './branch-warehouse-transfer-price.service';
import { consumeTransferSourceStockLots } from './branch-warehouse-transfer-stock.service';

type CreateDeps = {
  ensureActiveBranch: (branchId: number) => Promise<unknown>;
  assertActiveBookVariants: (ids: number[]) => Promise<void>;
  transferRepo: any;
  findLines: (transferId: number) => Promise<BranchWarehouseTransferLine[]>;
};

export async function createBranchWarehouseTransfer(
  deps: CreateDeps,
  branchId: number,
  dto: CreateBranchWarehouseTransferDto,
  actorUserId: string,
): Promise<BranchWarehouseTransferResponseDto> {
  await deps.ensureActiveBranch(branchId);
  await deps.assertActiveBookVariants(
    (dto.lines ?? []).map((line) => line.bookVariantId),
  );

  const year = new Date().getFullYear();
  const countThisYear = await deps.transferRepo
    .createQueryBuilder('doc')
    .where('EXTRACT(YEAR FROM doc."createdAt") = :year', { year })
    .getCount();
  const transferNumber = buildNextBranchWarehouseTransferNumber(
    year,
    countThisYear,
  );

  const duplicate = await deps.transferRepo.findOne({
    where: { transferNumber, isActive: true },
  });
  if (duplicate) {
    throw new BadRequestException(
      `Transfer number ${transferNumber} already exists`,
    );
  }

  const grouped = groupCreateTransferLines(dto);
  const priceMap = await resolveLatestTransferPrices(
    deps.transferRepo,
    dto.sourceWarehouseId,
    [...grouped.keys()],
  );

  const createdTransfer = await deps.transferRepo.manager.transaction(
    async (tx) => {
      const transferRepo = tx.getRepository(BranchWarehouseTransfer);
      const lineRepo = tx.getRepository(BranchWarehouseTransferLine);

      const transfer = await transferRepo.save(
        transferRepo.create({
          transferNumber,
          branchId,
          sourceWarehouseId: dto.sourceWarehouseId,
          status: 'transferred',
          createdByUserId: actorUserId,
          createdAtWorkflow: new Date(),
          notes: dto.notes?.trim() || undefined,
        }),
      );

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
        dto.sourceWarehouseId,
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
      return transfer;
    },
  );

  const lines = await deps.findLines(createdTransfer.id);
  return toBranchWarehouseTransferResponse(createdTransfer, lines);
}
