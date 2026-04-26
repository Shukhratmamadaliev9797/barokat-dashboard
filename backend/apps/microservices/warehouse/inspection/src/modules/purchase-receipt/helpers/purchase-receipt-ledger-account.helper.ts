import { Logger } from '@nestjs/common';
import type { QueryRunner } from 'typeorm';

export async function resolveWarehouseExpenseAccountIdIfAvailable(params: {
  qr: QueryRunner;
  logger: Logger;
  userId: string;
}): Promise<number | null> {
  const { qr, logger } = params;
  const tableRows = (await qr.query(
    `SELECT to_regclass('public.financial_account')::text AS regclass`,
  )) as Array<{ regclass: string | null }>;
  const tableCheck = tableRows[0];
  if (!tableCheck?.regclass) {
    logger.warn(
      'financial_account table not found; warehouse expense posting skipped',
    );
    return null;
  }

  const existingRows = (await qr.query(
    `SELECT id
     FROM financial_account
     WHERE owner_type = 'warehouse_expense'
       AND owner_id = 1
       AND "isActive" = true
     ORDER BY id DESC
     LIMIT 1`,
  )) as Array<{ id: number | string }>;
  const accountId = Number(existingRows[0]?.id ?? 0);
  if (accountId > 0) return accountId;

  logger.warn(
    "Warehouse expense account not found (owner_type='warehouse_expense', owner_id=1); " +
      'extra-cost ledger posting skipped',
  );
  return null;
}

export async function resolveSupplierFinancialAccountId(params: {
  qr: QueryRunner;
  supplierId: number;
  userId: string;
  logger: Logger;
}): Promise<number | null> {
  const { qr, supplierId, userId, logger } = params;
  const supplierRows = (await qr.query(
    `SELECT financial_account_id AS "financialAccountId"
     FROM supplier
     WHERE id = $1 AND "isActive" = true
     LIMIT 1`,
    [supplierId],
  )) as Array<{ financialAccountId: number | null }>;

  const existingId = Number(supplierRows[0]?.financialAccountId ?? 0);
  if (existingId > 0) return existingId;

  const inserted = (await qr.query(
    `INSERT INTO financial_account (owner_type, owner_id, "createdAt", "updatedAt", "isActive", "createdBy")
     VALUES ('supplier', $1, NOW(), NOW(), true, $2)
     ON CONFLICT DO NOTHING
     RETURNING id`,
    [supplierId, userId],
  )) as Array<{ id: number | string }>;
  const insertedId = Number(inserted[0]?.id ?? 0);
  const resolvedId =
    insertedId > 0
      ? insertedId
      : await findLatestSupplierAccountId(qr, supplierId);
  if (resolvedId <= 0) {
    logger.warn(`Supplier ${supplierId} financial account create/find failed`);
    return null;
  }

  await qr.query(
    `UPDATE supplier
     SET financial_account_id = $1, "updatedAt" = NOW()
     WHERE id = $2 AND (financial_account_id IS NULL OR financial_account_id <> $1)`,
    [resolvedId, supplierId],
  );
  return resolvedId;
}

async function findLatestSupplierAccountId(
  qr: QueryRunner,
  supplierId: number,
): Promise<number> {
  const rows = (await qr.query(
    `SELECT id
     FROM financial_account
     WHERE owner_type = 'supplier'
       AND owner_id = $1
       AND "isActive" = true
     ORDER BY id DESC
     LIMIT 1`,
    [supplierId],
  )) as Array<{ id: number | string }>;
  return Number(rows[0]?.id ?? 0);
}
