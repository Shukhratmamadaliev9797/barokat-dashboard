import { Injectable } from '@nestjs/common';
import { BranchReplenishmentQueryDto } from '../dto/branch-replenishment-query.dto';
import { BranchReplenishmentRequestResponseDto } from '../dto/branch-replenishment-response.dto';
import { toBranchReplenishmentResponse } from '../transformers/branch-replenishment.transformer';
import { BranchReplenishmentBaseService } from './branch-replenishment-base.service';

@Injectable()
export class BranchReplenishmentQueryService extends BranchReplenishmentBaseService {
  async findByBranch(
    branchId: number,
    query: BranchReplenishmentQueryDto,
  ): Promise<BranchReplenishmentRequestResponseDto[]> {
    await this.ensureActiveBranch(branchId);
    const where: Record<string, unknown> = { branchId, isActive: true };
    if (query.status && query.status !== 'delivered')
      where.status = query.status;
    if (query.originType) where.originType = query.originType;

    const requests = await this.requestRepo.find(
      query.status === 'delivered'
        ? {
            where: [
              { ...where, status: 'delivered' },
              { ...where, status: 'fulfilled' as const },
            ],
            order: { id: 'DESC' },
          }
        : {
            where,
            order: { id: 'DESC' },
          },
    );
    if (requests.length === 0) return [];

    const requestIds = requests.map((item) => item.id);
    const lines = await this.lineRepo.find({
      where: requestIds.map((requestId) => ({ requestId, isActive: true })),
      order: { id: 'ASC' },
    });
    const linesByRequest = new Map<number, typeof lines>();
    for (const line of lines) {
      if (!linesByRequest.has(line.requestId)) {
        linesByRequest.set(line.requestId, []);
      }
      linesByRequest.get(line.requestId)?.push(line);
    }

    return requests.map((item) =>
      toBranchReplenishmentResponse(item, linesByRequest.get(item.id) ?? []),
    );
  }

  async findOne(id: number): Promise<BranchReplenishmentRequestResponseDto> {
    const request = await this.findRequestOrFail(id);
    const lines = await this.findLines(request.id);
    return toBranchReplenishmentResponse(request, lines);
  }
}
