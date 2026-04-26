import { BadRequestException, Injectable } from '@nestjs/common';
import { ApproveBranchReplenishmentRequestDto } from '../dto/approve-branch-replenishment-request.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { FulfillBranchReplenishmentRequestDto } from '../dto/fulfill-branch-replenishment-request.dto';
import { RejectBranchReplenishmentRequestDto } from '../dto/reject-branch-replenishment-request.dto';
import { BranchReplenishmentRequestLine } from '../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../entities/branch-replenishment-request.entity';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';
import { postApprovedRequestDebt } from './branch-replenishment-workflow/branch-replenishment-workflow-finance.helper';
import { approveReplenishmentRequestOperation } from './branch-replenishment-workflow/branch-replenishment-workflow-approve.operation';
import { deliverReplenishmentRequestOperation } from './branch-replenishment-workflow/branch-replenishment-workflow-deliver.operation';
import { upsertTransferProfitSnapshots } from './branch-replenishment-workflow/branch-replenishment-workflow-profit.helper';
import { findReplenishmentOneResponse } from './branch-replenishment-workflow/branch-replenishment-workflow-response.helper';
import { restoreConsumedReplenishmentSourceStockLots } from './branch-replenishment-workflow/branch-replenishment-workflow-stock-restore.helper';

@Injectable()
export class BranchReplenishmentWorkflowService extends BranchReplenishmentBaseService {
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
    return approveReplenishmentRequestOperation(
      {
        findRequestOrFail: (requestId) => this.findRequestOrFail(requestId),
        ensureStatus: (request, allowed, action) =>
          this.ensureStatus(request, allowed as any, action),
        managerTransaction: (run) =>
          this.requestRepo.manager.transaction((tx) => run(tx)),
        upsertTransferProfitSnapshots: (
          tx,
          request,
          lines,
          status,
          transferDate,
        ) =>
          upsertTransferProfitSnapshots(
            tx,
            request,
            lines,
            status,
            transferDate,
          ),
        postApprovedRequestDebt: (tx, request, lines, normalizedActorUserId) =>
          postApprovedRequestDebt(
            tx,
            request,
            lines,
            normalizedActorUserId,
          ),
        findOneResponse: (requestId) => this.findOneResponse(requestId),
      },
      id,
      dto,
      actorUserId,
    );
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

  async cancel(
    id: number,
    dto: RejectBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    this.ensureStatus(request, ['approved'], 'cancel');

    await this.requestRepo.manager.transaction(async (tx) => {
      const requestRepo = tx.getRepository(BranchReplenishmentRequest);
      const txRequest = await requestRepo.findOne({
        where: { id: request.id, isActive: true },
      });
      if (!txRequest) {
        throw new BadRequestException(
          'Replenishment request not found during cancel',
        );
      }

      await restoreConsumedReplenishmentSourceStockLots(tx, txRequest.id);
      txRequest.status = 'cancelled';
      if (dto.reason?.trim()) {
        txRequest.notes = txRequest.notes
          ? `${txRequest.notes}\nCancelled reason: ${dto.reason.trim()}`
          : dto.reason.trim();
      }
      await requestRepo.save(txRequest);
    });
    return this.findOneResponse(request.id);
  }

  async deliver(
    id: number,
    dto: FulfillBranchReplenishmentRequestDto,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return deliverReplenishmentRequestOperation(
      {
        findRequestOrFail: (requestId) => this.findRequestOrFail(requestId),
        ensureStatus: (request, allowed, action) =>
          this.ensureStatus(request, allowed as any, action),
        managerTransaction: (run) =>
          this.requestRepo.manager.transaction((tx) => run(tx)),
        upsertTransferProfitSnapshots: (
          tx,
          request,
          lines,
          status,
          transferDate,
        ) =>
          upsertTransferProfitSnapshots(
            tx,
            request,
            lines,
            status,
            transferDate,
          ),
        findOneResponse: (requestId) => this.findOneResponse(requestId),
      },
      id,
      dto,
    );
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
        throw new BadRequestException(
          'Replenishment request not found during archive',
        );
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
      if (lines.length > 0) {
        await lineRepo.save(lines);
      }
    });
    return { ok: true };
  }

  private async findOneResponse(
    id: number,
  ): Promise<BranchReplenishmentRequestResponseDto> {
    return findReplenishmentOneResponse(
      {
        findRequestOrFail: (requestId) => this.findRequestOrFail(requestId),
        findLines: (requestId) => this.findLines(requestId),
      },
      id,
    );
  }
}
