import { Injectable } from '@nestjs/common';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { CreateBranchReplenishmentRequestDto } from '../dto/create-branch-replenishment-request.dto';
import { UpdateBranchReplenishmentRequestDto } from '../dto/update-branch-replenishment-request.dto';
import { toBranchReplenishmentResponse } from '../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';
import { createBranchReplenishmentRequest } from './branch-replenishment-create/branch-replenishment-create-operation.service';
import { resolveReplenishmentWholesalePrices } from './branch-replenishment-create/branch-replenishment-price.service';
import { updateSubmittedReplenishmentRequest } from './branch-replenishment-create/branch-replenishment-update-operation.service';

@Injectable()
export class BranchReplenishmentCreateService extends BranchReplenishmentBaseService {
  async create(
    branchId: number,
    dto: CreateBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return createBranchReplenishmentRequest(
      {
        ensureActiveBranch: (id) => this.ensureActiveBranch(id),
        assertActiveBookVariants: (ids) => this.assertActiveBookVariants(ids),
        requestRepo: this.requestRepo,
        lineRepo: this.lineRepo,
        findLines: (requestId) => this.findLines(requestId),
      },
      branchId,
      dto,
      actorUserId,
    );
  }

  async updateSubmitted(
    id: number,
    dto: UpdateBranchReplenishmentRequestDto,
    actorUserId: string,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return updateSubmittedReplenishmentRequest(
      {
        findRequestOrFail: (requestId) => this.findRequestOrFail(requestId),
        ensureStatus: (request, allowed, action) =>
          this.ensureStatus(request as any, allowed as any, action),
        assertActiveBookVariants: (ids) => this.assertActiveBookVariants(ids),
        resolveWholesalePrices: (sourceWarehouseId, variantIds) =>
          resolveReplenishmentWholesalePrices(
            this.requestRepo,
            sourceWarehouseId,
            variantIds,
          ),
        transaction: (run) =>
          this.requestRepo.manager.transaction((tx) => run(tx as any)),
        findLines: (requestId) => this.findLines(requestId),
        mapResponse: (request, lines) =>
          toBranchReplenishmentResponse(request as any, lines as any),
      },
      id,
      dto,
      actorUserId,
    );
  }
}
