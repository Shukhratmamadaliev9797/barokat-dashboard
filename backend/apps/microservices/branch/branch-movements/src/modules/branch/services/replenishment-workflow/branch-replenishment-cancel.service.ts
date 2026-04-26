import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchReplenishmentRequestResponseDto } from '../../dto/branch-replenishment-response.dto';
import { RejectBranchReplenishmentRequestDto } from '../../dto/reject-branch-replenishment-request.dto';
import { Branch } from '../../entities/branch.entity';
import { BranchInventory } from '../../entities/branch-inventory.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { toBranchReplenishmentResponse } from '../../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from '../branch-replenishment-base.service';
import { BranchReplenishmentFinancialService } from './branch-replenishment-financial.service';
import { BranchReplenishmentLineOperationsService } from './branch-replenishment-line-operations.service';
import { BranchReplenishmentStockLotService } from './branch-replenishment-stock-lot.service';

@Injectable()
export class BranchReplenishmentCancelService extends BranchReplenishmentBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory) inventoryRepo: Repository<BranchInventory>,
    @InjectRepository(BranchReplenishmentRequest)
    requestRepo: Repository<BranchReplenishmentRequest>,
    @InjectRepository(BranchReplenishmentRequestLine)
    lineRepo: Repository<BranchReplenishmentRequestLine>,
    private readonly financialService: BranchReplenishmentFinancialService,
    private readonly lineOperations: BranchReplenishmentLineOperationsService,
    private readonly stockLotService: BranchReplenishmentStockLotService,
  ) {
    super(repo, inventoryRepo, requestRepo, lineRepo);
  }

  async cancel(
    id: number,
    dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['approved'], 'cancel');

    await this.requestRepo.manager.transaction(async (tx) => {
      const requestRepo = tx.getRepository(BranchReplenishmentRequest);
      const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);
      const txRequest = await requestRepo.findOne({ where: { id: request.id, isActive: true } });
      if (!txRequest) {
        throw new BadRequestException('Replenishment request not found during cancellation');
      }

      const lines = await lineRepo.find({
        where: { requestId: request.id, isActive: true },
        order: { id: 'ASC' },
      });
      const movements = lines.map((line) => {
        const qty = Number(line.approvedQuantity ?? line.requestedQuantity ?? 0);
        this.lineOperations.assertValidMovement(Number(line.bookVariantId), qty, 'approved');
        return { bookVariantId: Number(line.bookVariantId), quantity: qty };
      });

      await this.stockLotService.restoreSourceStockLots(tx, txRequest.sourceWarehouseId, movements);
      await this.financialService.postCancelReverseDebt(tx, txRequest, lines);

      txRequest.status = 'cancelled';
      if (dto.reason?.trim()) {
        txRequest.notes = txRequest.notes
          ? `${txRequest.notes}\nCancelled reason: ${dto.reason.trim()}`
          : dto.reason.trim();
      }
      await requestRepo.save(txRequest);
    });

    return this.findOneResponse(id);
  }

  private async findOneResponse(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    const lines = await this.findLines(id);
    return toBranchReplenishmentResponse(request, lines);
  }
}
