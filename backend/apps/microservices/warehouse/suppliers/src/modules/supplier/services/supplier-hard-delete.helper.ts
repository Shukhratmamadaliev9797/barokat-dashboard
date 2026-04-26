import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { DataSource, Repository } from 'typeorm';
import { Supplier } from '../entities/supplier.entity';

export type SupplierHardDeleteCheckResult = {
  canDelete: boolean;
  references: Array<{ table: string; column: string; count: number }>;
  positiveBalances: Array<{ currency: string; balance: number }>;
  reasons: string[];
};

export async function hardDeleteSupplierCheck(params: {
  id: number;
  supplierRepo: Repository<Supplier>;
  dataSource: DataSource;
  manager: Repository<Supplier>['manager'];
}): Promise<SupplierHardDeleteCheckResult> {
  const { id, supplierRepo, dataSource, manager } = params;
  const item = await supplierRepo.findOne({ where: { id, isActive: true } });
  if (!item) {
    throw new NotFoundException('Ta`minotchi topilmadi');
  }

  const references = await collectSupplierReferences(dataSource, id);
  const positiveBalances = await getPositiveSupplierBalances(manager, id);
  const reasons: string[] = [];
  if (references.length > 0) {
    const text = references.map((row) => `${row.table} (${row.count})`).join(', ');
    reasons.push(`Ta'minotchiga bog'langan ma'lumotlar bor: ${text}.`);
  }
  if (positiveBalances.length > 0) {
    const balanceText = positiveBalances
      .map((row) => `${row.currency}=${row.balance.toFixed(2)}`)
      .join(', ');
    reasons.push(`Ta'minotchi hisobida noldan katta balans bor: ${balanceText}.`);
  }

  return {
    canDelete: reasons.length === 0,
    references,
    positiveBalances,
    reasons,
  };
}

export async function hardDeleteSupplier(params: {
  id: number;
  supplierRepo: Repository<Supplier>;
  dataSource: DataSource;
  manager: Repository<Supplier>['manager'];
}): Promise<void> {
  const { id, supplierRepo, dataSource, manager } = params;
  const item = await supplierRepo.findOne({ where: { id, isActive: true } });
  if (!item) {
    throw new NotFoundException('Ta`minotchi topilmadi');
  }

  const check = await hardDeleteSupplierCheck({
    id,
    supplierRepo,
    dataSource,
    manager,
  });
  if (!check.canDelete) {
    throw new BadRequestException({
      message: "Ta'minotchini o'chirib bo'lmaydi",
      reasons: check.reasons,
    });
  }

  await manager.query('DELETE FROM supplier WHERE id = $1', [id]);
}

function quoteIdent(value: string): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

async function collectSupplierReferences(
  dataSource: DataSource,
  supplierId: number,
): Promise<Array<{ table: string; column: string; count: number }>> {
  const refs = await dataSource.query<Array<{ table_name: string; column_name: string }>>(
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
        AND ccu.table_name = 'supplier'
        AND ccu.column_name = 'id'
      `,
  );

  const references: Array<{ table: string; column: string; count: number }> = [];
  for (const ref of refs) {
    const table = String(ref.table_name ?? '').trim();
    const column = String(ref.column_name ?? '').trim();
    if (!table || !column) {
      continue;
    }

    const tableSql = quoteIdent(table);
    const columnSql = quoteIdent(column);
    const rows = await dataSource.query<Array<{ cnt: string | number }>>(
      `SELECT COUNT(*)::text AS cnt FROM public.${tableSql} WHERE ${columnSql} = $1`,
      [supplierId],
    );
    const count = Number(rows?.[0]?.cnt ?? 0);
    if (count > 0) {
      references.push({ table, column, count });
    }
  }

  return references;
}

async function getPositiveSupplierBalances(
  manager: Repository<Supplier>['manager'],
  supplierId: number,
): Promise<Array<{ currency: string; balance: number }>> {
  try {
    const rows = await manager.query<
      Array<{ currency: string; debit: string | number; credit: string | number }>
    >(
      `
        SELECT
          ft.currency AS currency,
          COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS debit,
          COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS credit
        FROM financial_transaction ft
        INNER JOIN financial_account fa
          ON fa.id = ft.financial_account_id
        WHERE ft."isActive" = true
          AND fa.owner_type = 'supplier'
          AND fa.owner_id = $1
        GROUP BY ft.currency
        `,
      [supplierId],
    );

    return rows
      .map((row) => ({
        currency: String(row.currency ?? 'UZS').toUpperCase(),
        balance: Number(Number(row.debit ?? 0) - Number(row.credit ?? 0)),
      }))
      .filter((row) => Number.isFinite(row.balance) && row.balance > 0);
  } catch {
    return [];
  }
}
