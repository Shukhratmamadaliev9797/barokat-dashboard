import { BadRequestException } from '@nestjs/common';
import { ApproveBranchReplenishmentRequestDto } from '../../dto/approve-branch-replenishment-request.dto';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { consumeReplenishmentSourceStockLots } from './branch-replenishment-workflow-stock-consume.helper';
import {
  normalizeActorUserId,
  toMoney,
} from './branch-replenishment-workflow-utils';

export async function approveReplenishmentRequestOperation(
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
    postApprovedRequestDebt: (
      tx: any,
      request: BranchReplenishmentRequest,
      lines: BranchReplenishmentRequestLine[],
      actorUserId?: string | null,
    ) => Promise<void>;
    findOneResponse: (id: number) => Promise<any>;
  },
  id: number,
  dto: ApproveBranchReplenishmentRequestDto,
  actorUserId: string,
) {
  const request = await deps.findRequestOrFail(id);
  deps.ensureStatus(request, ['submitted'], 'approve');

  await deps.managerTransaction(async (tx) => {
    const requestRepo = tx.getRepository(BranchReplenishmentRequest);
    const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);

    const txRequest = await requestRepo.findOne({
      where: { id: request.id, isActive: true },
    });
    if (!txRequest) {
      throw new BadRequestException(
        'Replenishment request not found during approval',
      );
    }

    const lines = await lineRepo.find({
      where: { requestId: request.id, isActive: true },
      order: { id: 'ASC' },
    });
    const approvedMap = new Map<number, number>();
    for (const row of dto.lines ?? []) {
      const variantId = Number(row.bookVariantId);
      const qty = Number(row.approvedQuantity);
      if (!Number.isInteger(variantId) || variantId <= 0) continue;
      if (!Number.isInteger(qty) || qty <= 0) continue;
      approvedMap.set(variantId, qty);
    }

    for (const line of lines) {
      line.approvedQuantity =
        approvedMap.get(line.bookVariantId) ?? line.requestedQuantity;
    }
    for (const line of lines) {
      await tx.query(
        `
        UPDATE branch_replenishment_request_line
        SET approved_quantity = $1,
            "updatedAt" = NOW()
        WHERE id = $2
          AND "isActive" = true
        `,
        [line.approvedQuantity ?? null, line.id],
      );
    }

    const normalizedActorUserId =
      normalizeActorUserId(actorUserId) ??
      normalizeActorUserId(txRequest.requestedByUserId);
    const approvedAt = new Date();
    txRequest.status = 'approved';
    txRequest.approvedByUserId = normalizedActorUserId ?? undefined;
    txRequest.approvedAt = approvedAt;
    await tx.query(
      `
      UPDATE branch_replenishment_request
      SET status = 'approved',
          approved_by_user_id = $1,
          approved_at = $2,
          "updatedAt" = NOW()
      WHERE id = $3
        AND "isActive" = true
      `,
      [normalizedActorUserId, approvedAt, txRequest.id],
    );

    const approvedMovements = lines
      .map((line) => ({
        line,
        qty: Number(line.approvedQuantity ?? line.requestedQuantity ?? 0),
      }))
      .filter((item) => Number.isInteger(item.qty) && item.qty > 0);

    const transferUnitPriceMap = await consumeReplenishmentSourceStockLots(
      tx,
      txRequest.sourceWarehouseId,
      {
        requestId: txRequest.id,
        requestNumber: txRequest.requestNumber,
        branchId: txRequest.branchId,
        movedAt: approvedAt,
        actorUserId:
          normalizedActorUserId ?? txRequest.requestedByUserId ?? 'system',
      },
      approvedMovements.map((item) => ({
        lineId: item.line.id,
        bookVariantId: item.line.bookVariantId,
        quantity: item.qty,
      })),
    );

    for (const item of approvedMovements) {
      const transferMeta = transferUnitPriceMap.get(
        Number(item.line.bookVariantId),
      );
      if (!transferMeta) continue;
      const transferPrice =
        transferMeta.wholesalePrice > 0
          ? transferMeta.wholesalePrice
          : transferMeta.costPrice;
      const unitProfit = Number(
        (transferPrice - transferMeta.supplierPrice).toFixed(2),
      );
      const totalProfit = Number((unitProfit * item.qty).toFixed(2));

      item.line.warehouseUnitCost = toMoney(transferMeta.supplierPrice);
      item.line.transferUnitPrice = toMoney(transferPrice);
      item.line.transferProfitPerUnit = toMoney(unitProfit);
      item.line.transferProfitTotal = toMoney(totalProfit);
    }
    await lineRepo.save(lines);

    await deps.upsertTransferProfitSnapshots(
      tx,
      txRequest,
      lines,
      'approved',
      txRequest.approvedAt ?? new Date(),
    );
    await deps.postApprovedRequestDebt(
      tx,
      txRequest,
      lines,
      normalizedActorUserId,
    );
  });

  return deps.findOneResponse(request.id);
}
