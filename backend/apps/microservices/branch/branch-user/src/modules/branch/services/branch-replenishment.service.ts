import { Injectable } from '@nestjs/common';
import { ApproveBranchReplenishmentRequestDto } from '../dto/approve-branch-replenishment-request.dto';
import { BranchReplenishmentQueryDto } from '../dto/branch-replenishment-query.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { CreateBranchReplenishmentRequestDto } from '../dto/create-branch-replenishment-request.dto';
import { FulfillBranchReplenishmentRequestDto } from '../dto/fulfill-branch-replenishment-request.dto';
import { RejectBranchReplenishmentRequestDto } from '../dto/reject-branch-replenishment-request.dto';
import { BranchReplenishmentCreateService } from './branch-replenishment-create.service';
import { BranchReplenishmentQueryService } from './branch-replenishment-query.service';
import { BranchReplenishmentWorkflowService } from './branch-replenishment-workflow.service';

@Injectable()
export class BranchReplenishmentService {
  constructor(
    private readonly creator: BranchReplenishmentCreateService,
    private readonly queryService: BranchReplenishmentQueryService,
    private readonly workflowService: BranchReplenishmentWorkflowService,
  ) {}

  create(
    branchId: number,
    dto: CreateBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.creator.create(branchId, dto, actorUserId);
  }

  findByBranch(
    branchId: number,
    query: BranchReplenishmentQueryDto,
  ): Promise<BranchReplenishmentRequestResponseDto[]> {
    return this.queryService.findByBranch(branchId, query);
  }

  findOne(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    return this.queryService.findOne(id);
  }

  submit(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    return this.workflowService.submit(id);
  }

  approve(
    id: number,
    dto: ApproveBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.workflowService.approve(id, dto, actorUserId);
  }

  reject(
    id: number,
    dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.workflowService.reject(id, dto);
  }

  fulfill(
    id: number,
    dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return this.workflowService.fulfill(id, dto);
  }
}
