import { BadRequestException } from '@nestjs/common';

type SqlQueryable = {
  query: <T = unknown>(query: string, parameters?: unknown[]) => Promise<T>;
};

export type CurrentExchangeRate = {
  id: number;
  baseCurrency: string;
  quoteCurrency: string;
  rate: number;
  effectiveAt: Date;
};

type ExchangeRateRow = {
  id: number | string;
  baseCurrency: string;
  quoteCurrency: string;
  rate: string | number;
  effectiveAt: Date | string;
};

export async function getCurrentExchangeRate(
  db: SqlQueryable,
  baseCurrency = 'USD',
  quoteCurrency = 'UZS',
): Promise<CurrentExchangeRate> {
  const base = normalizeCurrency(baseCurrency);
  const quote = normalizeCurrency(quoteCurrency);
  const rows = await db.query<ExchangeRateRow[]>(
    `
    SELECT
      id,
      base_currency AS "baseCurrency",
      quote_currency AS "quoteCurrency",
      rate,
      effective_at AS "effectiveAt"
    FROM exchange_rate
    WHERE "isActive" = true
      AND base_currency = $1
      AND quote_currency = $2
    ORDER BY effective_at DESC, id DESC
    LIMIT 1
    `,
    [base, quote],
  );

  const row = rows[0];
  if (!row) {
    throw new BadRequestException(`Current exchange rate is not configured for ${base}/${quote}`);
  }

  const rate = Number(row.rate ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new BadRequestException(`Current exchange rate is invalid for ${base}/${quote}`);
  }

  return {
    id: Number(row.id),
    baseCurrency: base,
    quoteCurrency: quote,
    rate: round4(rate),
    effectiveAt: row.effectiveAt instanceof Date ? row.effectiveAt : new Date(row.effectiveAt),
  };
}

function normalizeCurrency(input: string): string {
  return String(input ?? '').trim().toUpperCase();
}

function round4(value: number): number {
  return Number(value.toFixed(4));
}
