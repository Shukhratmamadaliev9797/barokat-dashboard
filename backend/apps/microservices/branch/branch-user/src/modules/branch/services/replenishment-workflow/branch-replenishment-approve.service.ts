import { BadRequestException, Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { ApproveBranchReplenishmentRequestDto } from '../../dto/approve-branch-replenishment-request.dto';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchReplenishmentFinancialService } from './branch-replenishment-financial.service';
import { BranchReplenishmentSnapshotService } from './branch-replenishment-snapshot.service';

@Injectable()
export class BranchReplenishmentApproveService {
  constructor(
    private readonly financialService: BranchReplenishmentFinancialService,
    private readonly snapshotService: BranchReplenishmentSnapshotService,
  ) {}

  async execute(
    tx: EntityManager,
    requestId: number,
    dto: ApproveBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<void> {
    const requestRepo = tx.getRepository(BranchReplenishmentRequest);
    const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);

    const txRequest = await requestRepo.findOne({
      where: { id: requestId, isActive: true },
    });
    if (!txRequest) {
      throw new BadRequestException('Replenishment request not found during approval');
    }

    const lines = await lineRepo.find({
      where: { requestId, isActive: true },
      order: { id: 'ASC' },
    });
    const approvedMap = this.buildApprovedQuantityMap(dto);
    for (const line of lines) {
      line.approvedQuantity = approvedMap.get(line.bookVariantId) ?? line.requestedQuantity;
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

    await this.snapshotService.upsertTransferProfitSnapshots(
      tx,
      txRequest,
      lines,
      'approved',
      txRequest.approvedAt ?? new Date(),
    );
    await this.financialService.postApprovedRequestDebt(
      tx,
      txRequest,
      lines,
      normalizedActorUserId,
    );
  }

  private buildApprovedQuantityMap(
    dto: ApproveBranchReplenishmentRequestDto,
  ): Map<number, number> {
    const result = new Map<number, number>();
    for (const row of dto.lines ?? []) {
      const variantId = Number(row.bookVariantId);
      const qty = Number(row.approvedQuantity);
      if (!Number.isInteger(variantId) || variantId <= 0) continue;
      if (!Number.isInteger(qty) || qty <= 0) continue;
      result.set(variantId, qty);
    }
    return result;
  }
}

function normalizeActorUserId(value: string | null | undefined): string | null {
  const normalized = String(value ?? '').trim();
  return normalized.length > 0 ? normalized : null;
}
