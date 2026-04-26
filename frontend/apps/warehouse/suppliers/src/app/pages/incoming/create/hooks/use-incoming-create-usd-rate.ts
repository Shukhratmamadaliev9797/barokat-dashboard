import { useEffect, useRef } from 'react';
import { bt, getStoredUsdRateDefault, isLikelyUsdUzsRate } from '../utils';
import { normalizeApiBaseUrl } from '../../services/incoming.api';

type UseIncomingCreateUsdRateParams = {
  usdRate: string;
  onUsdRateChange: (value: string) => void;
};

function parseRatePayload(payload: any): number {
  const direct = Number(payload?.rate ?? 0);
  if (isLikelyUsdUzsRate(direct)) return direct;
  const fromData = Number(payload?.data?.rate ?? 0);
  if (isLikelyUsdUzsRate(fromData)) return fromData;
  const fromResults = Number(payload?.results?.[0]?.rate ?? 0);
  if (isLikelyUsdUzsRate(fromResults)) return fromResults;
  return 0;
}

async function fetchCurrentUsdRate(apiBase: string): Promise<number> {
  const endpoint = `${apiBase}/exchange-rates/current?baseCurrency=USD&quoteCurrency=UZS`;
  let response = await fetch(endpoint, {
    credentials: 'include',
    cache: 'no-store',
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    response = await fetch(endpoint, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
  }
  if (!response.ok) return 0;
  const payload = await response.json().catch(() => null);
  return parseRatePayload(payload);
}

export function useIncomingCreateUsdRate({
  usdRate,
  onUsdRateChange,
}: UseIncomingCreateUsdRateParams) {
  const touchedRef = useRef(false);

  useEffect(() => {
    if (usdRate.trim()) {
      touchedRef.current = true;
    }
  }, [usdRate]);

  useEffect(() => {
    let isCancelled = false;
    const initial = getStoredUsdRateDefault();
    if (initial && !touchedRef.current) {
      onUsdRateChange(initial);
    }

    const sources = [
      normalizeApiBaseUrl(),
      import.meta.env.VITE_GATEWAY_API_URL,
      import.meta.env.VITE_CORE_SETTINGS_API_URL,
      'http://localhost:9000/api',
      'http://localhost:9000/api',
    ]
      .map((item) => String(item ?? '').trim().replace(/\/$/, ''))
      .filter(Boolean);

    void (async () => {
      for (const apiBase of [...new Set(sources)]) {
        try {
          const rate = await fetchCurrentUsdRate(apiBase);
          if (!isLikelyUsdUzsRate(rate)) continue;
          if (!isCancelled && !touchedRef.current) {
            onUsdRateChange(bt(String(rate)));
          }
          return;
        } catch {
          continue;
        }
      }
    })();

    return () => {
      isCancelled = true;
    };
  }, [onUsdRateChange]);
}
