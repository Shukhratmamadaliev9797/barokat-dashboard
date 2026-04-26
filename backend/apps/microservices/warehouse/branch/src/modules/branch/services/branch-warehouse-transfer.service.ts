import { Injectable } from '@nestjs/common';
import { BranchWarehouseTransferQueryDto } from '../dto/branch-warehouse-transfer-query.dto';
import { BranchWarehouseTransferResponseDto } from '../dto/branch-warehouse-transfer-response.dto';
import { CancelBranchWarehouseTransferDto } from '../dto/cancel-branch-warehouse-transfer.dto';
import { CreateBranchWarehouseTransferDto } from '../dto/create-branch-warehouse-transfer.dto';
import { UpdateBranchWarehouseTransferDto } from '../dto/update-branch-warehouse-transfer.dto';
import { BranchWarehouseTransferCreateService } from './branch-warehouse-transfer-create.service';
import { BranchWarehouseTransferQueryService } from './branch-warehouse-transfer-query.service';
import { BranchWarehouseTransferWorkflowService } from './branch-warehouse-transfer-workflow.service';

@Injectable()
export class BranchWarehouseTransferService {
  constructor(
    private readonly creator: BranchWarehouseTransferCreateService,
    private readonly queryService: BranchWarehouseTransferQueryService,
    private readonly workflowService: BranchWarehouseTransferWorkflowService,
  ) {}

  create(
    branchId: number,
    dto: CreateBranchWarehouseTransferDto,
    actorUserId: string,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return this.creator.create(branchId, dto, actorUserId);
  }

  findByBranch(
    branchId: number,
    query: BranchWarehouseTransferQueryDto,
  ): Promise<BranchWarehouseTransferResponseDto[]> {
    return this.queryService.findByBranch(branchId, query);
  }

  findOne(id: number): Promise<BranchWarehouseTransferResponseDto> {
    return this.queryService.findOne(id);
  }

  updateTransferred(
    id: number,
    dto: UpdateBranchWarehouseTransferDto,
    actorUserId: string,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return this.creator.updateTransferred(id, dto, actorUserId);
  }

  deliver(id: number): Promise<BranchWarehouseTransferResponseDto> {
    return this.workflowService.deliver(id);
  }

  cancel(
    id: number,
    dto: CancelBranchWarehouseTransferDto,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return this.workflowService.cancel(id, dto);
  }

  archive(id: number): Promise<{ ok: true }> {
    return this.workflowService.archive(id);
  }
}
