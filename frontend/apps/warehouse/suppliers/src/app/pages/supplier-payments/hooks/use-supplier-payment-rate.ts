import { useEffect, useMemo, useState } from 'react';

export function useSupplierPaymentRate(apiBase: string, isOpen: boolean) {
  const [usdRate, setUsdRate] = useState<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const controller = new AbortController();
    const apiCandidates = [
      apiBase,
      import.meta.env.VITE_GATEWAY_API_URL,
      import.meta.env.VITE_CORE_SETTINGS_API_URL,
      import.meta.env.VITE_CLIENTS_SUPPLIERS_API_URL,
      'http://localhost:9000/api',
      'http://localhost:9000/api',
    ]
      .map((value) =>
        String(value ?? '')
          .trim()
          .replace(/\/$/, ''),
      )
      .filter(Boolean);

    const loadRate = async () => {
      for (const base of [...new Set(apiCandidates)]) {
        try {
          let response = await fetch(
            `${base}/exchange-rates/current?baseCurrency=USD&quoteCurrency=UZS`,
            {
              credentials: 'include',
              cache: 'no-store',
              signal: controller.signal,
              headers: { Accept: 'application/json' },
            },
          );
          if (response.status === 304) {
            response = await fetch(
              `${base}/exchange-rates/current?baseCurrency=USD&quoteCurrency=UZS`,
              {
                credentials: 'include',
                cache: 'reload',
                signal: controller.signal,
                headers: { Accept: 'application/json' },
              },
            );
          }
          if (!response.ok) continue;
          const payload = (await response.json().catch(() => null)) as {
            rate?: number | string | null;
          } | null;
          const parsed = Number(payload?.rate ?? 0);
          if (Number.isFinite(parsed) && parsed > 0) {
            if (!cancelled) setUsdRate(parsed);
            return;
          }
        } catch {
          continue;
        }
      }
      if (!cancelled) setUsdRate(null);
    };

    void loadRate();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [apiBase, isOpen]);

  const formattedUsdRate = useMemo(() => {
    if (!usdRate || !Number.isFinite(usdRate)) return '-';
    return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 2 }).format(
      usdRate,
    );
  }, [usdRate]);

  return { usdRate, formattedUsdRate };
}
