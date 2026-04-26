import {
  readJson,
  requestExchangeRateApi,
  toArray,
  toObject,
} from './exchange-rates.http';
import type { ExchangeRateItem } from './exchange-rates.types';

export type { ExchangeRateItem } from './exchange-rates.types';

export async function fetchCurrentExchangeRate(
  baseCurrency = 'USD',
  quoteCurrency = 'UZS',
): Promise<ExchangeRateItem | null> {
  const params = new URLSearchParams({ baseCurrency, quoteCurrency });
  const response = await requestExchangeRateApi(
    `/exchange-rates/current?${params.toString()}`,
  );
  if (!response.ok) return null;
  return toObject<ExchangeRateItem>(await readJson(response));
}

export async function fetchExchangeRateHistory(input?: {
  baseCurrency?: string;
  quoteCurrency?: string;
  page?: number;
  limit?: number;
}): Promise<ExchangeRateItem[]> {
  const params = new URLSearchParams({
    baseCurrency: input?.baseCurrency ?? 'USD',
    quoteCurrency: input?.quoteCurrency ?? 'UZS',
    page: String(input?.page ?? 1),
    limit: String(input?.limit ?? 50),
  });
  const response = await requestExchangeRateApi(
    `/exchange-rates/history?${params.toString()}`,
  );
  if (!response.ok) return [];
  return toArray<ExchangeRateItem>(await readJson(response));
}

export async function updateCurrentExchangeRate(
  rate: number,
  baseCurrency = 'USD',
  quoteCurrency = 'UZS',
): Promise<ExchangeRateItem | null> {
  const params = new URLSearchParams({ baseCurrency, quoteCurrency });
  const response = await requestExchangeRateApi(
    `/exchange-rates/current?${params.toString()}`,
    {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rate }),
    },
  );
  if (!response.ok) return null;
  return toObject<ExchangeRateItem>(await readJson(response));
}

export async function deleteExchangeRateById(
  id: number,
): Promise<ExchangeRateItem | null> {
  if (!Number.isInteger(id) || id <= 0) return null;
  const response = await requestExchangeRateApi(`/exchange-rates/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) return null;
  return toObject<ExchangeRateItem>(await readJson(response));
}
