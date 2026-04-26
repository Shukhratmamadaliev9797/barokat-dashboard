import { BadRequestException } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { BranchWarehouseTransferLine } from '../entities/branch-warehouse-transfer-line.entity';
import { BranchWarehouseTransfer } from '../entities/branch-warehouse-transfer.entity';

export async function restoreTransferSourceStockLots(
  tx: EntityManager,
  sourceWarehouseId: number,
  lines: Array<{ bookVariantId: number; quantity: number }>,
): Promise<void> {
  if (!Number.isInteger(sourceWarehouseId) || sourceWarehouseId <= 0) {
    throw new BadRequestException(
      'sourceWarehouseId must be a positive integer',
    );
  }

  for (const line of lines) {
    const qty = Number(line.quantity ?? 0);
    if (!Number.isInteger(qty) || qty <= 0) continue;

    const lots = await tx.query<Array<{ id: number | string }>>(
      `
      SELECT sl.id
      FROM stock_lot sl
      INNER JOIN stock_lot_ownership slo
        ON slo.stock_lot_id = sl.id
       AND slo."isActive" = true
       AND slo.owner_type = 'warehouse'
       AND slo.owner_id = $2
      WHERE sl."isActive" = true
        AND sl.book_variant_id = $1
      ORDER BY sl.received_at DESC, sl.id DESC
      LIMIT 1
      `,
      [line.bookVariantId, sourceWarehouseId],
    );

    const lotId = Number(lots[0]?.id ?? 0);
    if (!Number.isInteger(lotId) || lotId <= 0) {
      throw new BadRequestException(
        `Stock lot not found for reverse (variant=${line.bookVariantId}, warehouse=${sourceWarehouseId})`,
      );
    }

    await tx.query(
      `
      UPDATE stock_lot
      SET quantity = COALESCE(quantity, 0) + $1,
          "updatedAt" = NOW()
      WHERE id = $2
      `,
      [qty, lotId],
    );
  }
}

export async function postTransferCancelReverseDebt(
  tx: EntityManager,
  transfer: BranchWarehouseTransfer,
  lines: BranchWarehouseTransferLine[],
): Promise<void> {
  const accountId = await ensureTransferBranchFinancialAccountId(
    tx,
    transfer.branchId,
  );
  const total = lines.reduce((sum, line) => {
    const qty = Number(line.quantity ?? 0);
    const unitPrice = Number(line.incomingUnitPrice ?? 0);
    if (!Number.isInteger(qty) || qty <= 0) return sum;
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) return sum;
    return sum + qty * unitPrice;
  }, 0);
  const normalizedTotal = Number(total.toFixed(2));
  if (normalizedTotal <= 0) return;

  const actorUserId = transfer.createdByUserId || 'system';

  await tx.query(
    `
    INSERT INTO financial_transaction
      (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
       payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
       "isActive", "createdAt", "updatedAt", "createdBy")
    VALUES
      ($1, 'KIRIM', 'CREDIT', $2, 'UZS', 1, $2,
       'TRANSFER', $3, 'branch_replenishment', $4, NOW(), $5,
       true, NOW(), NOW(), $6)
    `,
    [
      accountId,
      normalizedTotal.toFixed(2),
      transfer.id,
      transfer.branchId,
      `Fillial o'tkazmasi #${transfer.transferNumber} bekor qilindi (qarz reversal)`,
      actorUserId,
    ],
  );
}

export async function ensureTransferBranchFinancialAccountId(
  tx: EntityManager,
  branchId: number,
): Promise<number> {
  const inserted = await tx.query<Array<{ id: number | string }>>(
    `
    INSERT INTO financial_account
      (owner_type, owner_id, notes, "isActive", "createdAt", "updatedAt")
    VALUES
      ('branch', $1, 'Auto-created for branch akt-sverka', true, NOW(), NOW())
    ON CONFLICT DO NOTHING
    RETURNING id
    `,
    [branchId],
  );
  const insertedId = Number(inserted[0]?.id ?? 0);
  if (insertedId > 0) return insertedId;

  const rows = await tx.query<Array<{ id: number | string }>>(
    `
    SELECT id
    FROM financial_account
    WHERE owner_type = 'branch'
      AND owner_id = $1
      AND "isActive" = true
    ORDER BY id DESC
    LIMIT 1
    `,
    [branchId],
  );
  const existingId = Number(rows[0]?.id ?? 0);
  if (existingId > 0) return existingId;
  throw new BadRequestException(
    'Fillial uchun financial_account yaratib bo‘lmadi',
  );
}
