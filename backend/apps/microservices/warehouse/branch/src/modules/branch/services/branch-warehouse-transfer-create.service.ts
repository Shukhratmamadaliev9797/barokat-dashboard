import { Injectable } from '@nestjs/common';
import { BranchWarehouseTransferResponseDto } from '../dto/branch-warehouse-transfer-response.dto';
import { CreateBranchWarehouseTransferDto } from '../dto/create-branch-warehouse-transfer.dto';
import { UpdateBranchWarehouseTransferDto } from '../dto/update-branch-warehouse-transfer.dto';
import { BranchWarehouseTransferBaseService } from './branch-warehouse-transfer-base.service';
import { createBranchWarehouseTransfer } from './branch-warehouse-transfer-create/branch-warehouse-transfer-create-operation.service';
import { updateTransferredBranchWarehouseTransfer } from './branch-warehouse-transfer-create/branch-warehouse-transfer-update-operation.service';

@Injectable()
export class BranchWarehouseTransferCreateService extends BranchWarehouseTransferBaseService {
  async create(
    branchId: number,
    dto: CreateBranchWarehouseTransferDto,
    actorUserId: string,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return createBranchWarehouseTransfer(
      {
        ensureActiveBranch: (id) => this.ensureActiveBranch(id),
        assertActiveBookVariants: (ids) => this.assertActiveBookVariants(ids),
        transferRepo: this.transferRepo,
        findLines: (transferId) => this.findLines(transferId),
      },
      branchId,
      dto,
      actorUserId,
    );
  }

  async updateTransferred(
    id: number,
    dto: UpdateBranchWarehouseTransferDto,
    actorUserId: string,
  ): Promise<BranchWarehouseTransferResponseDto> {
    return updateTransferredBranchWarehouseTransfer(
      {
        findTransferOrFail: (transferId) => this.findTransferOrFail(transferId),
        ensureStatus: (row, allowed, action) =>
          this.ensureStatus(row, allowed as any, action),
        ensureActiveBranch: (branchId) => this.ensureActiveBranch(branchId),
        assertActiveBookVariants: (ids) => this.assertActiveBookVariants(ids),
        transferRepo: this.transferRepo,
        findLines: (transferId) => this.findLines(transferId),
      },
      id,
      dto,
      actorUserId,
    );
  }
}
