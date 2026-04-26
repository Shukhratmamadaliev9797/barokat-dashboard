import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BranchReplenishmentRequestResponseDto } from '../../dto/branch-replenishment-response.dto';
import { FulfillBranchReplenishmentRequestDto } from '../../dto/fulfill-branch-replenishment-request.dto';
import { Branch } from '../../entities/branch.entity';
import { BranchInventory } from '../../entities/branch-inventory.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { toBranchReplenishmentResponse } from '../../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from '../branch-replenishment-base.service';
import { BranchReplenishmentLineOperationsService } from './branch-replenishment-line-operations.service';
import { BranchReplenishmentSnapshotService } from './branch-replenishment-snapshot.service';

@Injectable()
export class BranchReplenishmentDeliverService extends BranchReplenishmentBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory) inventoryRepo: Repository<BranchInventory>,
    @InjectRepository(BranchReplenishmentRequest)
    requestRepo: Repository<BranchReplenishmentRequest>,
    @InjectRepository(BranchReplenishmentRequestLine)
    lineRepo: Repository<BranchReplenishmentRequestLine>,
    private readonly lineOperations: BranchReplenishmentLineOperationsService,
    private readonly snapshotService: BranchReplenishmentSnapshotService,
  ) {
    super(repo, inventoryRepo, requestRepo, lineRepo);
  }

  async deliver(
    id: number,
    dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['approved'], 'deliver');

    await this.requestRepo.manager.transaction(async (tx) => {
      const requestRepo = tx.getRepository(BranchReplenishmentRequest);
      const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);
      const inventoryRepo = tx.getRepository(BranchInventory);
      const txRequest = await requestRepo.findOne({ where: { id: request.id, isActive: true } });
      if (!txRequest) throw new BadRequestException('Replenishment request not found during fulfillment');

      const lines = await lineRepo.find({
        where: { requestId: request.id, isActive: true },
        order: { id: 'ASC' },
      });
      const fulfilledMap = this.lineOperations.buildFulfilledQuantityMap(dto.lines);
      const movements = lines.map((line) => {
        const fallback = line.approvedQuantity ?? line.requestedQuantity;
        const qty = fulfilledMap.get(line.bookVariantId) ?? fallback;
        this.lineOperations.assertValidMovement(Number(line.bookVariantId), Number(qty), 'fulfilled');
        return { line, qty: Number(qty) };
      });

      await this.lineOperations.applyDeliveredToBranchInventory(
        inventoryRepo,
        txRequest.branchId,
        movements,
      );
      await lineRepo.save(lines);

      txRequest.status = 'delivered';
      txRequest.fulfilledAt = new Date();
      await requestRepo.save(txRequest);
      await this.snapshotService.upsertTransferProfitSnapshots(
        tx,
        txRequest,
        lines,
        'delivered',
        txRequest.fulfilledAt,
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
