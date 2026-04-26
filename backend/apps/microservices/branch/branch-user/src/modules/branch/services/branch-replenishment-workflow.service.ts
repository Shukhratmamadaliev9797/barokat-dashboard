import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApproveBranchReplenishmentRequestDto } from '../dto/approve-branch-replenishment-request.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { FulfillBranchReplenishmentRequestDto } from '../dto/fulfill-branch-replenishment-request.dto';
import { RejectBranchReplenishmentRequestDto } from '../dto/reject-branch-replenishment-request.dto';
import { Branch } from '../entities/branch.entity';
import { BranchInventory } from '../entities/branch-inventory.entity';
import { BranchReplenishmentRequest } from '../entities/branch-replenishment-request.entity';
import { BranchReplenishmentRequestLine } from '../entities/branch-replenishment-request-line.entity';
import { toBranchReplenishmentResponse } from '../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';
import { BranchReplenishmentApproveService } from './replenishment-workflow/branch-replenishment-approve.service';
import { BranchReplenishmentFulfillService } from './replenishment-workflow/branch-replenishment-fulfill.service';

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
    private readonly fulfillService: BranchReplenishmentFulfillService,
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

  async approve(
    id: number,
    dto: ApproveBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['submitted'], 'approve');

    await this.requestRepo.manager.transaction(async (tx) => {
      await this.approveService.execute(tx, request.id, dto, actorUserId);
    });

    return this.findOneResponse(request.id);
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

  async fulfill(
    id: number,
    dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['approved'], 'fulfill');

    await this.requestRepo.manager.transaction(async (tx) => {
      await this.fulfillService.execute(tx, request.id, dto);
    });

    return this.findOneResponse(request.id);
  }

  private async findOneResponse(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    const lines = await this.findLines(id);
    return toBranchReplenishmentResponse(request, lines);
  }
}
