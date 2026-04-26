import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchReplenishmentRequestResponseDto } from '../../dto/branch-replenishment-response.dto';
import { ApproveBranchReplenishmentRequestDto } from '../../dto/approve-branch-replenishment-request.dto';
import { Branch } from '../../entities/branch.entity';
import { BranchInventory } from '../../entities/branch-inventory.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { toBranchReplenishmentResponse } from '../../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from '../branch-replenishment-base.service';
import { BranchReplenishmentFinancialService } from './branch-replenishment-financial.service';
import { BranchReplenishmentLineOperationsService } from './branch-replenishment-line-operations.service';
import { BranchReplenishmentSnapshotService } from './branch-replenishment-snapshot.service';
import { BranchReplenishmentStockLotService } from './branch-replenishment-stock-lot.service';

@Injectable()
export class BranchReplenishmentApproveService extends BranchReplenishmentBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory) inventoryRepo: Repository<BranchInventory>,
    @InjectRepository(BranchReplenishmentRequest)
    requestRepo: Repository<BranchReplenishmentRequest>,
    @InjectRepository(BranchReplenishmentRequestLine)
    lineRepo: Repository<BranchReplenishmentRequestLine>,
    private readonly financialService: BranchReplenishmentFinancialService,
    private readonly lineOperations: BranchReplenishmentLineOperationsService,
    private readonly snapshotService: BranchReplenishmentSnapshotService,
    private readonly stockLotService: BranchReplenishmentStockLotService,
  ) {
    super(repo, inventoryRepo, requestRepo, lineRepo);
  }

  async approve(
    id: number,
    dto: ApproveBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['submitted'], 'approve');

    await this.requestRepo.manager.transaction(async (tx) => {
      const requestRepo = tx.getRepository(BranchReplenishmentRequest);
      const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);
      const txRequest = await requestRepo.findOne({ where: { id: request.id, isActive: true } });
      if (!txRequest) throw new BadRequestException('Replenishment request not found during approval');

      const lines = await lineRepo.find({ where: { requestId: request.id, isActive: true }, order: { id: 'ASC' } });
      const approvedMap = new Map<number, number>();
      for (const row of dto.lines ?? []) {
        const variantId = Number(row.bookVariantId);
        const qty = Number(row.approvedQuantity);
        if (!Number.isInteger(variantId) || variantId <= 0 || !Number.isInteger(qty) || qty <= 0) continue;
        approvedMap.set(variantId, qty);
      }

      const movements = lines.map((line) => {
        line.approvedQuantity = approvedMap.get(line.bookVariantId) ?? line.requestedQuantity;
        const qty = Number(line.approvedQuantity ?? line.requestedQuantity);
        this.lineOperations.assertValidMovement(Number(line.bookVariantId), qty, 'approved');
        return { line, qty };
      });

      const normalizedActorUserId =
        normalizeActorUserId(actorUserId) ?? normalizeActorUserId(txRequest.requestedByUserId);
      const approvedAt = new Date();

      const transferPriceMap = await this.stockLotService.consumeSourceStockLots(
        tx,
        txRequest.sourceWarehouseId,
        {
          requestId: txRequest.id,
          requestNumber: txRequest.requestNumber,
          branchId: txRequest.branchId,
          movedAt: approvedAt,
          actorUserId: normalizedActorUserId ?? txRequest.requestedByUserId ?? 'system',
        },
        movements.map((item) => ({ bookVariantId: item.line.bookVariantId, quantity: item.qty })),
      );
      this.lineOperations.applyApprovedPricingToLines(movements, transferPriceMap);
      await lineRepo.save(lines);

      txRequest.status = 'approved';
      txRequest.approvedByUserId = normalizedActorUserId ?? undefined;
      txRequest.approvedAt = approvedAt;
      await requestRepo.save(txRequest);

      await this.snapshotService.upsertTransferProfitSnapshots(
        tx,
        txRequest,
        lines,
        'approved',
        approvedAt,
      );
      await this.financialService.postApprovedRequestDebt(
        tx,
        txRequest,
        lines,
        normalizedActorUserId,
      );
    });

    return this.findOneResponse(id);
  }

  private async findOneResponse(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    const lines = await this.findLines(id);
    return toBranchReplenishmentResponse(request, lines);
  }
}

function normalizeActorUserId(value: string | null | undefined): string | null {
  const normalized = String(value ?? '').trim();
  return normalized.length > 0 ? normalized : null;
}
