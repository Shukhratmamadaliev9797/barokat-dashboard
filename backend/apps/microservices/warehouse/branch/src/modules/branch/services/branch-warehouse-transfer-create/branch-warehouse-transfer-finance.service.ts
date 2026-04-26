import { BadRequestException } from '@nestjs/common';
import { EntityManager } from 'typeorm';
import { BranchWarehouseTransferLine } from '../../entities/branch-warehouse-transfer-line.entity';
import { BranchWarehouseTransfer } from '../../entities/branch-warehouse-transfer.entity';

export async function postTransferredBranchTransferDebt(
  tx: EntityManager,
  transfer: BranchWarehouseTransfer,
  lines: BranchWarehouseTransferLine[],
  actorUserId: string,
): Promise<void> {
  const accountId = await ensureBranchFinancialAccountIdForTransfer(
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

  await tx.query(
    `
    INSERT INTO financial_transaction
      (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
       payment_method, reference_id, reference_type, branch_id, transaction_date, notes,
       "isActive", "createdAt", "updatedAt", "createdBy")
    VALUES
      ($1, 'KIRIM', 'DEBIT', $2, 'UZS', 1, $2,
       'TRANSFER', $3, 'branch_replenishment', $4, NOW(), $5,
       true, NOW(), NOW(), $6)
    `,
    [
      accountId,
      normalizedTotal.toFixed(2),
      transfer.id,
      transfer.branchId,
      `Fillial o'tkazmasi #${transfer.transferNumber} tasdiqlandi`,
      actorUserId,
    ],
  );
}

export async function ensureBranchFinancialAccountIdForTransfer(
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
