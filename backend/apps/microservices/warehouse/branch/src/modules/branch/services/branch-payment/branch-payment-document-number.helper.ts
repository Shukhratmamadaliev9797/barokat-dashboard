import { EntityManager } from 'typeorm';

export async function hasBranchPaymentTable(
  manager: EntityManager,
): Promise<boolean> {
  const rows = await manager.query<Array<{ tableName: string | null }>>(
    `SELECT to_regclass('public.branch_payment') AS "tableName"`,
  );
  return Boolean(rows[0]?.tableName);
}

export async function generateBranchPaymentDocumentNumber(
  manager: EntityManager,
): Promise<string> {
  const year = new Date().getFullYear();
  if (!(await hasBranchPaymentTable(manager))) {
    return `BPM-${year}-${String(Date.now()).slice(-6)}`;
  }
  const pattern = `BPM-${year}-%`;
  const rows = await manager.query<Array<{ next: string | number }>>(
    `
    SELECT COALESCE(MAX(NULLIF(SPLIT_PART(document_number, '-', 3), '')::int), 0) + 1 AS next
    FROM branch_payment
    WHERE "isActive" = true
      AND document_number LIKE $1
    `,
    [pattern],
  );
  const next = Number(rows[0]?.next ?? 1);
  return `BPM-${year}-${String(next).padStart(4, '0')}`;
}
