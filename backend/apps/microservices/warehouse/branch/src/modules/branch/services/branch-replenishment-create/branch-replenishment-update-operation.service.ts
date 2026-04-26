import { BadRequestException } from '@nestjs/common';
import { BranchReplenishmentRequestResponseDto } from '../../dto/branch-replenishment-response.dto';
import { UpdateBranchReplenishmentRequestDto } from '../../dto/update-branch-replenishment-request.dto';
import { toBranchReplenishmentResponse } from '../../transformers/branch-replenishment.transformer';
import { buildUpdateReplenishmentLineGroup } from './branch-replenishment-line-group.service';
import {
  recreateApprovedReplenishmentArtifacts,
  safeDeleteByRequestId,
} from './branch-replenishment-artifact.service';

type UpdateDeps = {
  findRequestOrFail: (id: number) => Promise<{
    id: number;
    status:
      | 'submitted'
      | 'approved'
      | 'rejected'
      | 'cancelled'
      | 'draft'
      | 'delivered'
      | 'fulfilled';
    requestNumber: string;
    branchId: number;
    sourceWarehouseId: number;
    approvedByUserId?: string | null;
    approvedAt?: Date | null;
  }>;
  ensureStatus: (
    request: { status: string },
    allowed: string[],
    action: string,
  ) => void;
  assertActiveBookVariants: (ids: number[]) => Promise<void>;
  resolveWholesalePrices: (
    sourceWarehouseId: number,
    variantIds: number[],
  ) => Promise<Map<number, number>>;
  transaction: (
    run: (tx: {
      query: <T = unknown>(sql: string, params?: unknown[]) => Promise<T[]>;
    }) => Promise<void>,
  ) => Promise<void>;
  findLines: (requestId: number) => Promise<unknown[]>;
  mapResponse: (
    request: unknown,
    lines: unknown[],
  ) => BranchReplenishmentRequestResponseDto;
};

export async function updateSubmittedReplenishmentRequest(
  deps: UpdateDeps,
  id: number,
  dto: UpdateBranchReplenishmentRequestDto,
  actorUserId: string,
): Promise<BranchReplenishmentRequestResponseDto> {
  const request = await deps.findRequestOrFail(id);
  deps.ensureStatus(request, ['submitted', 'approved'], 'update');
  const isApprovedEdit = request.status === 'approved';

  const nextSourceWarehouseId = Number(
    dto.sourceWarehouseId ?? request.sourceWarehouseId,
  );
  if (!Number.isInteger(nextSourceWarehouseId) || nextSourceWarehouseId <= 0) {
    throw new BadRequestException(
      'sourceWarehouseId must be a positive integer',
    );
  }

  const grouped = buildUpdateReplenishmentLineGroup(dto);
  await deps.assertActiveBookVariants([...grouped.keys()]);
  const wholesalePriceMap = await deps.resolveWholesalePrices(
    nextSourceWarehouseId,
    [...grouped.keys()],
  );

  await deps.transaction(async (tx) => {
    await tx.query(
      `UPDATE branch_replenishment_request
       SET source_warehouse_id = $1,
           notes = $2,
           "updatedAt" = NOW(),
           "updatedBy" = $3
       WHERE id = $4`,
      [nextSourceWarehouseId, dto.notes?.trim() || null, actorUserId, id],
    );

    await safeDeleteByRequestId(
      tx,
      'transfer_profit_snapshot',
      'request_id',
      id,
    );
    await safeDeleteByRequestId(
      tx,
      'stock_movement',
      "source_id = $1 AND source_type = 'branch_replenishment'",
      id,
    );
    await safeDeleteByRequestId(
      tx,
      'inventory_movement',
      "source_id = $1 AND source_type = 'branch_replenishment'",
      id,
    );
    await safeDeleteByRequestId(
      tx,
      'financial_transaction',
      "reference_id = $1 AND reference_type = 'branch_replenishment'",
      id,
    );

    await tx.query(
      `DELETE FROM branch_replenishment_request_line WHERE request_id = $1`,
      [id],
    );

    for (const [bookVariantId, row] of grouped.entries()) {
      const transferUnitPrice =
        row.transferUnitPrice ?? wholesalePriceMap.get(bookVariantId) ?? null;
      await tx.query(
        `INSERT INTO branch_replenishment_request_line
          (request_id, book_variant_id, requested_quantity, approved_quantity, transfer_unit_price, "isActive", "createdAt", "updatedAt", "createdBy", "updatedBy")
         VALUES
          ($1, $2, $3, $4, $5, true, NOW(), NOW(), $6, $6)`,
        [
          id,
          bookVariantId,
          row.quantity,
          isApprovedEdit ? row.quantity : null,
          transferUnitPrice == null ? null : transferUnitPrice.toFixed(2),
          actorUserId,
        ],
      );
    }

    if (isApprovedEdit) {
      await recreateApprovedReplenishmentArtifacts(tx, {
        requestId: id,
        requestNumber: request.requestNumber,
        branchId: request.branchId,
        sourceWarehouseId: nextSourceWarehouseId,
        actorUserId,
        approvedByUserId: request.approvedByUserId ?? actorUserId,
        approvedAt: request.approvedAt ?? new Date(),
      });
    }
  });

  const updated = await deps.findRequestOrFail(id);
  const lines = await deps.findLines(id);
  return deps.mapResponse(updated, lines);
}
