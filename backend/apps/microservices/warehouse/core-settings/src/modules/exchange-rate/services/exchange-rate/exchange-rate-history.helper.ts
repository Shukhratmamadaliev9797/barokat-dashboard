import { Repository } from 'typeorm';
import { ExchangeRateHistoryQueryDto } from '../../dto/exchange-rate-history-query.dto';
import { ExchangeRateResponseDto } from '../../dto/exchange-rate-response.dto';
import { ExchangeRate } from '../../entities/exchange-rate.entity';
import { ExchangeRateHistoryRow } from './exchange-rate.types';
import { normalizeCurrency, round4, toIso } from './exchange-rate.utils';

export async function getExchangeRateHistory(
  repo: Repository<ExchangeRate>,
  query: ExchangeRateHistoryQueryDto,
  resolveUserNames: (rawUserIds: string[]) => Promise<Map<string, string>>,
): Promise<{
  count: number;
  results: ExchangeRateResponseDto[];
  totalPages: number;
  page: number;
  limit: number;
}> {
  const baseCurrency = normalizeCurrency(query.baseCurrency ?? 'USD');
  const quoteCurrency = normalizeCurrency(query.quoteCurrency ?? 'UZS');
  const page = Math.max(1, Number(query.page ?? 1));
  const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
  const offset = (page - 1) * limit;

  const countRows = await repo.manager.query<Array<{ count: string | number }>>(
    `
    SELECT COUNT(*) AS count
    FROM exchange_rate
    WHERE base_currency = $1
      AND quote_currency = $2
    `,
    [baseCurrency, quoteCurrency],
  );
  const count = Number(countRows[0]?.count ?? 0);

  const rows = await repo.manager.query<ExchangeRateHistoryRow[]>(
    `
    SELECT
      id,
      base_currency AS "baseCurrency",
      quote_currency AS "quoteCurrency",
      rate,
      effective_at AS "effectiveAt",
      "createdAt" AS "changedAt",
      "createdBy" AS "changedByUserId"
    FROM exchange_rate
    WHERE base_currency = $1
      AND quote_currency = $2
    ORDER BY effective_at DESC, id DESC
    LIMIT $3 OFFSET $4
    `,
    [baseCurrency, quoteCurrency, limit, offset],
  );

  const byUser = await resolveUserNames(
    rows.map((row) => String(row.changedByUserId ?? '').trim()),
  );

  return {
    count,
    results: rows.map((row) => ({
      id: Number(row.id),
      baseCurrency: row.baseCurrency,
      quoteCurrency: row.quoteCurrency,
      rate: round4(Number(row.rate ?? 0)),
      effectiveAt: toIso(row.effectiveAt),
      changedByUserId: row.changedByUserId,
      changedByUserName:
        row.changedByUserId != null
          ? (byUser.get(String(row.changedByUserId)) ??
            String(row.changedByUserId))
          : null,
      changedAt: toIso(row.changedAt),
    })),
    totalPages: Math.ceil(count / limit) || 1,
    page,
    limit,
  };
}
