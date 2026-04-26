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
    const total = await this.computeApprovedTotalUzs(tx, request.sourceWarehouseId, lines);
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

  private async computeApprovedTotalUzs(
    tx: EntityManager,
    sourceWarehouseId: number,
    lines: BranchReplenishmentRequestLine[],
  ): Promise<number> {
    if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) return 0;
    const variants = Array.from(
      new Set(
        lines
          .map((line) => Number(line.bookVariantId))
          .filter((value) => Number.isInteger(value) && value > 0),
      ),
    );
    if (variants.length === 0) return 0;

    const prices = await tx.query<Array<{ bookVariantId: number | string; unitCost: number | string }>>(
      `SELECT DISTINCT ON (sl.book_variant_id)
         sl.book_variant_id AS "bookVariantId",
         COALESCE(sl.cost_price, 0) AS "unitCost"
       FROM stock_lot sl
       INNER JOIN stock_lot_ownership slo
         ON slo.stock_lot_id = sl.id
        AND slo."isActive" = true
        AND slo.owner_type = 'warehouse'
        AND slo.owner_id = $1
       WHERE sl."isActive" = true
         AND sl.book_variant_id = ANY($2::int[])
       ORDER BY sl.book_variant_id, sl.received_at DESC, sl.id DESC`,
      [sourceWarehouseId, variants],
    );
    const priceMap = new Map<number, number>();
    for (const row of prices) priceMap.set(Number(row.bookVariantId), Number(row.unitCost ?? 0));

    let total = 0;
    for (const line of lines) {
      const qty = Number(line.approvedQuantity ?? line.requestedQuantity ?? 0);
      if (!Number.isInteger(qty) || qty <= 0) continue;
      const unitCost = Number(priceMap.get(Number(line.bookVariantId)) ?? 0);
      if (!Number.isFinite(unitCost) || unitCost <= 0) continue;
      total += unitCost * qty;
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
