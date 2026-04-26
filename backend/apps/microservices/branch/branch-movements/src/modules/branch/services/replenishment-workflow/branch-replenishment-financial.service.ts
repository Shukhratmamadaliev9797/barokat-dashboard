import { BadRequestException, Injectable } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { BranchReplenishmentRequestLine } from '../../entities/branch-replenishment-request-line.entity';
import { BranchReplenishmentRequest } from '../../entities/branch-replenishment-request.entity';

@Injectable()
export class BranchReplenishmentFinancialService {
  async postApprovedRequestDebt(
    tx: EntityManager,
    request: BranchReplenishmentRequest,
    lines: BranchReplenishmentRequestLine[],
    actorUserId?: string | null,
  ): Promise<void> {
    const accountId = await this.ensureBranchFinancialAccountId(tx, request.branchId);
    const total = this.computeApprovedTotalUzs(lines);
    if (total <= 0) return;

    await tx.query(
      `INSERT INTO financial_transaction
        (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
         payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
         "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES
        ($1, 'KIRIM', 'DEBIT', $2, 'UZS', 1, $2,
         'TRANSFER', $3, 'branch_replenishment', $4, NOW(), $5,
         true, NOW(), NOW(), $6)`,
      [
        accountId,
        total.toFixed(2),
        request.id,
        request.branchId,
        `Fillial buyurtmasi #${request.requestNumber} tasdiqlandi`,
        normalizeActorUserId(actorUserId),
      ],
    );
  }

  async postCancelReverseDebt(
    tx: EntityManager,
    request: BranchReplenishmentRequest,
    lines: BranchReplenishmentRequestLine[],
  ): Promise<void> {
    const accountId = await this.ensureBranchFinancialAccountId(tx, request.branchId);
    const total = this.computeApprovedTotalUzs(lines);
    if (total <= 0) return;

    const actorUserId = request.approvedByUserId || request.requestedByUserId || 'system';
    await tx.query(
      `INSERT INTO financial_transaction
        (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
         payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
         "isActive", "createdAt", "updatedAt", "createdBy")
       VALUES
        ($1, 'KIRIM', 'CREDIT', $2, 'UZS', 1, $2,
         'TRANSFER', $3, 'branch_replenishment', $4, NOW(), $5,
         true, NOW(), NOW(), $6)`,
      [
        accountId,
        total.toFixed(2),
        request.id,
        request.branchId,
        `Fillial buyurtmasi #${request.requestNumber} bekor qilindi (qarz reversal)`,
        actorUserId,
      ],
    );
  }

  private computeApprovedTotalUzs(lines: BranchReplenishmentRequestLine[]): number {
    let total = 0;
    for (const line of lines) {
      const qty = Number(line.approvedQuantity ?? line.requestedQuantity ?? 0);
      if (!Number.isInteger(qty) || qty <= 0) continue;
      const unitPrice = Number(line.transferUnitPrice ?? line.warehouseUnitCost ?? 0);
      if (!Number.isFinite(unitPrice) || unitPrice <= 0) continue;
      total += unitPrice * qty;
    }
    return Number(total.toFixed(2));
  }

  private async ensureBranchFinancialAccountId(tx: EntityManager, branchId: number): Promise<number> {
    const inserted = await tx.query<Array<{ id: number | string }>>(
      `INSERT INTO financial_account
        (owner_type, owner_id, notes, "isActive", "createdAt", "updatedAt")
       VALUES
        ('branch', $1, 'Auto-created for branch akt-sverka', true, NOW(), NOW())
       ON CONFLICT DO NOTHING
       RETURNING id`,
      [branchId],
    );
    const insertedId = Number(inserted[0]?.id ?? 0);
    if (insertedId > 0) return insertedId;

    const rows = await tx.query<Array<{ id: number | string }>>(
      `SELECT id
       FROM financial_account
       WHERE owner_type = 'branch'
         AND owner_id = $1
         AND "isActive" = true
       ORDER BY id DESC
       LIMIT 1`,
      [branchId],
    );
    const existingId = Number(rows[0]?.id ?? 0);
    if (existingId > 0) return existingId;
    throw new BadRequestException('Fillial uchun financial_account yaratib bo‘lmadi');
  }
}

function normalizeActorUserId(value: string | null | undefined): string | null {
  const normalized = String(value ?? '').trim();
  return normalized.length > 0 ? normalized : null;
}
