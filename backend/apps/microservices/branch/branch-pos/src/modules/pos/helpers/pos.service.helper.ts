import { BadRequestException } from '@nestjs/common';
import type { DataSource } from 'typeorm';
import type { CurrencyBalanceDto } from '../dto/financial-account-balance.dto';

type BalanceRow = {
  currency: string;
  debit: number | string;
  credit: number | string;
};

export type VariantRow = {
  id: number | string;
  bookId: number | string;
  barcode: string | null;
  code: string;
  title: string;
  itemType: 'book' | 'product';
  unit: 'gram' | 'dona' | 'qadoq' | null;
  marking: string | null;
  coverType: string | null;
  writtenLanguage: string | null;
  contentLanguage: string | null;
  currentStock: number | string | null;
  wholesalePrice: number | string | null;
  salePrice: number | string | null;
  retailPrice: number | string | null;
};

export async function findOrCreateFinancialAccount(
  dataSource: DataSource,
  ownerType: 'supplier' | 'customer' | 'employee',
  ownerId: number,
): Promise<number> {
  try {
    const inserted = await dataSource.manager.query<Array<{ id: number | string }>>(
      `
      INSERT INTO financial_account (owner_type, owner_id, "createdAt", "updatedAt", "isActive")
      VALUES ($1, $2, NOW(), NOW(), true)
      ON CONFLICT (owner_type, owner_id) WHERE "isActive" = true
      DO UPDATE SET "updatedAt" = NOW()
      RETURNING id
      `,
      [ownerType, ownerId],
    );
    const id = Number(inserted[0]?.id ?? 0);
    if (id > 0) return id;
  } catch {
    // Fallback to lookup when ON CONFLICT can't match partial unique index.
  }

  const existing = await dataSource.manager.query<Array<{ id: number | string }>>(
    `
    SELECT id
    FROM financial_account
    WHERE owner_type = $1
      AND owner_id = $2
      AND "isActive" = true
    ORDER BY id DESC
    LIMIT 1
    `,
    [ownerType, ownerId],
  );
  const existingId = Number(existing[0]?.id ?? 0);
  if (existingId > 0) return existingId;

  const created = await dataSource.manager.query<Array<{ id: number | string }>>(
    `
    INSERT INTO financial_account (owner_type, owner_id, "createdAt", "updatedAt", "isActive")
    VALUES ($1, $2, NOW(), NOW(), true)
    RETURNING id
    `,
    [ownerType, ownerId],
  );
  const createdId = Number(created[0]?.id ?? 0);
  if (createdId > 0) return createdId;

  throw new BadRequestException('Financial account could not be created');
}

export async function getBalanceRows(
  dataSource: DataSource,
  financialAccountId: number,
): Promise<CurrencyBalanceDto[]> {
  let rows: BalanceRow[] = [];
  try {
    rows = await dataSource.manager.query<BalanceRow[]>(
      `
      SELECT
        ft.currency,
        COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS debit,
        COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS credit
      FROM financial_transaction ft
      WHERE ft."isActive" = true
        AND ft.financial_account_id = $1
      GROUP BY ft.currency
      `,
      [financialAccountId],
    );
  } catch (error) {
    if (!isPgErrorCode(error, '42P01')) {
      throw error;
    }
    rows = [];
  }

  const byCurrency = new Map<string, BalanceRow>();
  for (const row of rows) {
    byCurrency.set(String(row.currency).toUpperCase(), row);
  }

  return ['UZS', 'USD', 'CARD'].map((currency) => {
    const row = byCurrency.get(currency);
    const debit = toMoney(row?.debit);
    const credit = toMoney(row?.credit);
    return {
      currency: currency as CurrencyBalanceDto['currency'],
      debit,
      credit,
      balance: round2(debit - credit),
    };
  });
}

export function buildVariantText(row: VariantRow): string {
  if (row.itemType === 'product') {
    const pieces = [row.marking, row.unit].filter(Boolean);
    return pieces.join(' · ') || 'Mahsulot';
  }

  const cover = row.coverType ? capitalize(row.coverType) : null;
  const language = row.contentLanguage ?? row.writtenLanguage ?? null;
  const pieces = [cover, language].filter(Boolean);
  return pieces.join(' · ') || 'Variant';
}

function toMoney(value: unknown): number {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return 0;
  return round2(num);
}

function round2(value: number): number {
  return Number(value.toFixed(2));
}

function capitalize(value: string): string {
  if (!value) return value;
  return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
}

function isPgErrorCode(error: unknown, code: string): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    (error as { code?: string }).code === code
  );
}

export function normalizePosPriceTier(input?: string): 'retail' | 'sale' | 'wholesale' {
  if (input === 'wholesale' || input === 'sale') return input;
  return 'retail';
}

export function convertUzsPriceToCurrency(
  value: unknown,
  currency: 'UZS' | 'USD',
  exchangeRate: number,
): number | null {
  const uzs = toMoney(value);
  if (uzs <= 0) return null;
  if (currency === 'USD') {
    return round2(uzs / Math.max(exchangeRate, 1));
  }
  return round2(uzs);
}

export function pickTierPrice(row: VariantRow, tier: 'retail' | 'sale' | 'wholesale'): unknown {
  if (tier === 'wholesale') return row.wholesalePrice;
  if (tier === 'sale') return row.salePrice;
  return row.retailPrice;
}
