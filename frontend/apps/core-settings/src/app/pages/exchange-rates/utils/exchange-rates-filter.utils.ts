import type { ExchangeRateItem } from '../../../services/exchange-rates.api';

export function filterUsdToUzsRows(params: {
  rows: ExchangeRateItem[];
  rateQuery: string;
  dateFrom: string;
  dateTo: string;
}) {
  const { rows, rateQuery, dateFrom, dateTo } = params;

  const usdToUzsRows = rows.filter(
    (row) => row.baseCurrency === 'USD' && row.quoteCurrency === 'UZS',
  );

  const normalizedRateQuery = rateQuery
    .trim()
    .replace(/\s+/g, '')
    .replace(',', '.');
  const fromTimestamp = dateFrom ? new Date(`${dateFrom}T00:00:00`).getTime() : null;
  const toTimestamp = dateTo ? new Date(`${dateTo}T23:59:59`).getTime() : null;

  return usdToUzsRows.filter((row) => {
    const value = Number(row.rate ?? 0);
    const effectiveTime = row.effectiveAt
      ? new Date(row.effectiveAt).getTime()
      : Number.NaN;

    if (normalizedRateQuery) {
      const rawRate = Number.isFinite(value) ? String(value) : '';
      const fixedRate = Number.isFinite(value)
        ? value.toFixed(6).replace(/0+$/, '').replace(/\.$/, '')
        : '';
      const normalizedRawRate = rawRate.replace(/\s+/g, '').replace(',', '.');
      const normalizedFixedRate = fixedRate
        .replace(/\s+/g, '')
        .replace(',', '.');

      if (
        !normalizedRawRate.includes(normalizedRateQuery) &&
        !normalizedFixedRate.includes(normalizedRateQuery)
      ) {
        return false;
      }
    }

    if (
      fromTimestamp !== null &&
      Number.isFinite(effectiveTime) &&
      effectiveTime < fromTimestamp
    ) {
      return false;
    }

    if (
      toTimestamp !== null &&
      Number.isFinite(effectiveTime) &&
      effectiveTime > toTimestamp
    ) {
      return false;
    }

    if (
      (fromTimestamp !== null || toTimestamp !== null) &&
      !Number.isFinite(effectiveTime)
    ) {
      return false;
    }

    return true;
  });
}
