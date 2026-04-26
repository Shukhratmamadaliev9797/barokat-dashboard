import { DataSource, Repository } from 'typeorm';
import { Client } from '../../entities/client.entity';
import {
  ClientHardDeleteReference,
  ClientPositiveBalance,
  isPgErrorCode,
} from './client.types';

function quoteIdent(value: string): string {
  return `"${String(value).replace(/"/g, '""')}"`;
}

export async function collectClientReferences(
  dataSource: DataSource,
  clientId: number,
): Promise<ClientHardDeleteReference[]> {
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
      AND ccu.table_name = 'client'
      AND ccu.column_name = 'id'
    `,
  );

  const references: ClientHardDeleteReference[] = [];
  for (const ref of refs) {
    const table = String(ref.table_name ?? '').trim();
    const column = String(ref.column_name ?? '').trim();
    if (!table || !column) continue;

    const rows = await dataSource.query<Array<{ cnt: string | number }>>(
      `SELECT COUNT(*)::text AS cnt FROM public.${quoteIdent(table)} WHERE ${quoteIdent(column)} = $1`,
      [clientId],
    );
    const count = Number(rows?.[0]?.cnt ?? 0);
    if (count > 0) references.push({ table, column, count });
  }

  return references;
}

export async function countClientSaleDocuments(
  repo: Repository<Client>,
  clientId: number,
): Promise<number> {
  const candidates = [
    `
      SELECT COUNT(*) AS count
      FROM sale_document
      WHERE "isActive" = true
        AND party_type = 'customer'
        AND party_id = $1
    `,
    `
      SELECT COUNT(*) AS count
      FROM sale_document
      WHERE is_active = true
        AND party_type = 'customer'
        AND party_id = $1
    `,
    `
      SELECT COUNT(*) AS count
      FROM sale_document
      WHERE "isActive" = true
        AND "partyType" = 'customer'
        AND "partyId" = $1
    `,
  ];

  for (const sql of candidates) {
    try {
      const rows = await repo.manager.query<Array<{ count: string | number }>>(
        sql,
        [clientId],
      );
      return Number(rows?.[0]?.count ?? 0);
    } catch (error) {
      if (isPgErrorCode(error, '42P01') || isPgErrorCode(error, '42703'))
        continue;
      throw error;
    }
  }

  return 0;
}

export async function getPositiveClientBalances(
  repo: Repository<Client>,
  clientId: number,
): Promise<ClientPositiveBalance[]> {
  try {
    const rows = await repo.manager.query<
      Array<{
        currency: string;
        debit: string | number;
        credit: string | number;
      }>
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
        AND fa.owner_type = 'customer'
        AND fa.owner_id = $1
      GROUP BY ft.currency
      `,
      [clientId],
    );

    return rows
      .map((row) => ({
        currency: String(row.currency ?? 'UZS').toUpperCase(),
        balance: Number(Number(row.debit ?? 0) - Number(row.credit ?? 0)),
      }))
      .filter((row) => Number.isFinite(row.balance) && row.balance > 0);
  } catch (error) {
    if (isPgErrorCode(error, '42P01')) return [];
    throw error;
  }
}
