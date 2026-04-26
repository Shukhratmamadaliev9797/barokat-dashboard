import { DataSource } from 'typeorm';
import { BranchArchiveCheckResult } from './branch-delete.types';

export type BranchReferenceRow = {
  table: string;
  column: string;
  count: number;
};

export function quoteIdent(value: string): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

export async function collectBranchHardDeleteReferences(
  dataSource: DataSource,
  id: number,
): Promise<BranchReferenceRow[]> {
  const refs = await dataSource.query<
    Array<{ table_name: string; column_name: string }>
  >(
    `
    SELECT
      tc.table_name,
      kcu.column_name
    FROM information_schema.table_constraints tc
    INNER JOIN information_schema.key_column_usage kcu
      ON tc.constraint_name = kcu.constraint_name
     AND tc.table_schema = kcu.table_schema
    INNER JOIN information_schema.constraint_column_usage ccu
      ON ccu.constraint_name = tc.constraint_name
     AND ccu.table_schema = tc.table_schema
    WHERE tc.constraint_type = 'FOREIGN KEY'
      AND tc.table_schema = 'public'
      AND ccu.table_name = 'branch'
      AND ccu.column_name = 'id'
    `,
  );

  const references: BranchReferenceRow[] = [];
  for (const ref of refs) {
    const table = String(ref.table_name ?? '').trim();
    const column = String(ref.column_name ?? '').trim();
    if (!table || !column) continue;

    const tableSql = quoteIdent(table);
    const columnSql = quoteIdent(column);
    const rows = await dataSource.query<Array<{ cnt: string | number }>>(
      `SELECT COUNT(*)::text AS cnt FROM public.${tableSql} WHERE ${columnSql} = $1`,
      [id],
    );
    const count = Number(rows?.[0]?.cnt ?? 0);
    if (count > 0) {
      references.push({ table, column, count });
    }
  }
  return references;
}

export function buildBranchHardDeleteReasons(
  references: BranchReferenceRow[],
  check: BranchArchiveCheckResult,
): string[] {
  const reasons: string[] = [];
  if (references.length > 0) {
    const text = references
      .map((row) => `${row.table} (${row.count})`)
      .join(', ');
    reasons.push(`Fillialga bog'langan ma'lumotlar bor: ${text}.`);
  }
  if (check.activeWorkerCount > 0) {
    reasons.push(
      `Fillialga ${check.activeWorkerCount} ta faol hodim biriktirilgan.`,
    );
  }
  if (check.activeInventoryLineCount > 0) {
    reasons.push(
      `Fillialga ${check.activeInventoryLineCount} ta faol qoldiq qatori bog'langan.`,
    );
  }
  if (check.totalReplenishmentCount > 0 || check.totalTransferCount > 0) {
    reasons.push(
      `Fillialga bog'langan hujjatlar bor (buyurtma: ${check.totalReplenishmentCount}, o'tkazma: ${check.totalTransferCount}).`,
    );
  }
  if (check.totalOnHandQuantity > 0 || check.totalReservedQuantity > 0) {
    reasons.push(
      `Fillial qoldig'i noldan katta (onHand: ${check.totalOnHandQuantity}, reserved: ${check.totalReservedQuantity}).`,
    );
  }
  if (check.debtRows.length > 0) {
    const debtText = check.debtRows
      .map((row) => `${row.currency}=${row.balance.toFixed(2)}`)
      .join(', ');
    reasons.push(`Fillial balanslari noldan katta: ${debtText}.`);
  }
  return reasons;
}
