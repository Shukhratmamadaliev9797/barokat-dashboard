import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApproveBranchReplenishmentRequestDto } from '../dto/approve-branch-replenishment-request.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { FulfillBranchReplenishmentRequestDto } from '../dto/fulfill-branch-replenishment-request.dto';
import { RejectBranchReplenishmentRequestDto } from '../dto/reject-branch-replenishment-request.dto';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { BranchReplenishmentRequestLine } from '../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../entities/branch-replenishment-request.entity';
import { Branch } from '../entities/branch.entity';
import { toBranchReplenishmentResponse } from '../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';
import { BranchReplenishmentApproveService } from './replenishment-workflow/branch-replenishment-approve.service';
import { BranchReplenishmentCancelService } from './replenishment-workflow/branch-replenishment-cancel.service';
import { BranchReplenishmentDeliverService } from './replenishment-workflow/branch-replenishment-deliver.service';

@Injectable()
export class BranchReplenishmentWorkflowService extends BranchReplenishmentBaseService {
  constructor(
    @InjectRepository(Branch) repo: Repository<Branch>,
    @InjectRepository(BranchInventory) inventoryRepo: Repository<BranchInventory>,
    @InjectRepository(BranchReplenishmentRequest)
    requestRepo: Repository<BranchReplenishmentRequest>,
    @InjectRepository(BranchReplenishmentRequestLine)
    lineRepo: Repository<BranchReplenishmentRequestLine>,
    private readonly approveService: BranchReplenishmentApproveService,
    private readonly cancelService: BranchReplenishmentCancelService,
    private readonly deliverService: BranchReplenishmentDeliverService,
  ) {
    super(repo, inventoryRepo, requestRepo, lineRepo);
  }

  async submit(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['submitted'], 'submit');

    if (request.status !== 'submitted') {
      request.status = 'submitted';
      await this.requestRepo.save(request);
    }
    return this.findOneResponse(request.id);
  }

  approve(
    id: number,
    dto: ApproveBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.approveService.approve(id, dto, actorUserId);
  }

  async reject(
    id: number,
    dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['submitted'], 'reject');

    request.status = 'rejected';
    if (dto.reason?.trim()) {
      request.notes = request.notes
        ? `${request.notes}\nRejected reason: ${dto.reason.trim()}`
        : dto.reason.trim();
    }
    await this.requestRepo.save(request);
    return this.findOneResponse(request.id);
  }

  cancel(
    id: number,
    dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.cancelService.cancel(id, dto);
  }

  deliver(
    id: number,
    dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.deliverService.deliver(id, dto);
  }

  async archive(id: number): Promise<{ ok: true }> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['rejected', 'cancelled'], 'archive');

    await this.requestRepo.manager.transaction(async (tx) => {
      const requestRepo = tx.getRepository(BranchReplenishmentRequest);
      const lineRepo = tx.getRepository(BranchReplenishmentRequestLine);
      const txRequest = await requestRepo.findOne({
        where: { id: request.id, isActive: true },
      });
      if (!txRequest) {
        throw new BadRequestException('Replenishment request not found during archive');
      }

      txRequest.isActive = false;
      txRequest.deletedAt = new Date();
      await requestRepo.save(txRequest);

      const lines = await lineRepo.find({
        where: { requestId: request.id, isActive: true },
      });
      for (const line of lines) {
        line.isActive = false;
        line.deletedAt = new Date();
      }
      if (lines.length > 0) await lineRepo.save(lines);
    });

    return { ok: true };
  }

  private async findOneResponse(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    const lines = await this.findLines(id);
    return toBranchReplenishmentResponse(request, lines);
  }
}
