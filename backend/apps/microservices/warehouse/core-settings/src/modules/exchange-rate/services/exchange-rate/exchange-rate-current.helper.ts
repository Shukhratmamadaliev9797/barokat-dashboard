import { getCurrentExchangeRate } from '@common/utils';
import { Repository } from 'typeorm';
import { ExchangeRateResponseDto } from '../../dto/exchange-rate-response.dto';
import { ExchangeRate } from '../../entities/exchange-rate.entity';
import { toIso } from './exchange-rate.utils';

export async function getCurrentExchangeRateWithMeta(
  repo: Repository<ExchangeRate>,
  baseCurrency: string,
  quoteCurrency: string,
  resolveUserNames: (rawUserIds: string[]) => Promise<Map<string, string>>,
): Promise<ExchangeRateResponseDto> {
  const current = await getCurrentExchangeRate(
    repo.manager,
    baseCurrency,
    quoteCurrency,
  );
  const rows = await repo.manager.query<
    Array<{ createdBy: string | null; createdAt: string | Date }>
  >(
    `
    SELECT
      "createdBy" AS "createdBy",
      "createdAt" AS "createdAt"
    FROM exchange_rate
    WHERE id = $1
    LIMIT 1
    `,
    [current.id],
  );

  const meta = rows[0];
  const changedByUserId = meta?.createdBy ?? null;
  const byUser = await resolveUserNames([String(changedByUserId ?? '').trim()]);

  return {
    id: current.id,
    baseCurrency: current.baseCurrency,
    quoteCurrency: current.quoteCurrency,
    rate: current.rate,
    effectiveAt: current.effectiveAt.toISOString(),
    changedByUserId,
    changedByUserName:
      changedByUserId != null
        ? (byUser.get(String(changedByUserId)) ?? String(changedByUserId))
        : null,
    changedAt: toIso(meta?.createdAt ?? current.effectiveAt),
  };
}
