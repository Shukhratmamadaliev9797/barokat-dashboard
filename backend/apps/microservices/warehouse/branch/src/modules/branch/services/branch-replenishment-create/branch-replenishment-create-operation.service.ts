import { BranchReplenishmentRequestResponseDto } from '../../dto/branch-replenishment-response.dto';
import { CreateBranchReplenishmentRequestDto } from '../../dto/create-branch-replenishment-request.dto';
import { toBranchReplenishmentResponse } from '../../transformers/branch-replenishment.transformer';
import { buildCreateReplenishmentLineGroup } from './branch-replenishment-line-group.service';
import { allocateNextReplenishmentRequestNumber } from './branch-replenishment-number.service';
import { resolveReplenishmentWholesalePrices } from './branch-replenishment-price.service';
import { Repository } from 'typeorm';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';

type CreateDeps = {
  ensureActiveBranch: (branchId: number) => Promise<unknown>;
  assertActiveBookVariants: (ids: number[]) => Promise<void>;
  requestRepo: Repository<BranchReplenishmentRequest>;
  lineRepo: Repository<BranchReplenishmentRequestLine>;
  findLines: (requestId: number) => Promise<BranchReplenishmentRequestLine[]>;
};

export async function createBranchReplenishmentRequest(
  deps: CreateDeps,
  branchId: number,
  dto: CreateBranchReplenishmentRequestDto,
  actorUserId: string,
): Promise<BranchReplenishmentRequestResponseDto> {
  await deps.ensureActiveBranch(branchId);
  await deps.assertActiveBookVariants(
    (dto.lines ?? []).map((line) => line.bookVariantId),
  );

  const requestNumber = await allocateNextReplenishmentRequestNumber(
    deps.requestRepo,
  );
  const grouped = buildCreateReplenishmentLineGroup(dto);
  const wholesalePriceMap = await resolveReplenishmentWholesalePrices(
    deps.requestRepo,
    dto.sourceWarehouseId,
    [...grouped.keys()],
  );

  const originType = dto.originType ?? 'branch_request';
  const requestedByBranchUserId =
    dto.requestedByBranchUserId?.trim() ||
    (originType === 'branch_request' ? actorUserId : undefined);
  const createdByWarehouseUserId =
    originType === 'warehouse_direct_sale' ? actorUserId : undefined;

  const request = await deps.requestRepo.save(
    deps.requestRepo.create({
      requestNumber,
      branchId,
      sourceWarehouseId: dto.sourceWarehouseId,
      status: 'submitted',
      originType,
      requestedByUserId: requestedByBranchUserId || actorUserId,
      requestedByBranchUserId,
      createdByWarehouseUserId,
      requestedAt: new Date(),
      notes: dto.notes?.trim() || undefined,
    }),
  );

  await deps.lineRepo.save(
    [...grouped.entries()].map(([bookVariantId, groupedLine]) => {
      const transferUnitPrice = wholesalePriceMap.get(bookVariantId) ?? null;
      return deps.lineRepo.create({
        requestId: request.id,
        bookVariantId,
        requestedQuantity: groupedLine.quantity,
        transferUnitPrice:
          transferUnitPrice == null ? null : transferUnitPrice.toFixed(2),
      });
    }),
  );

  const lines = await deps.findLines(request.id);
  return toBranchReplenishmentResponse(request, lines);
}
