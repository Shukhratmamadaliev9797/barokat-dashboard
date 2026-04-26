import { useEffect, useState } from 'react';
import { suppliersApiBase } from '../components/supplier-payment-modal.utils';

export function useSupplierUsdRate(isOpen: boolean) {
  const [usdRate, setUsdRate] = useState<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const controller = new AbortController();
    const apiCandidates = [suppliersApiBase(), import.meta.env.VITE_GATEWAY_API_URL]
      .map((value) => String(value ?? '').trim().replace(/\/$/, ''))
      .filter(Boolean);

    const loadRate = async () => {
      for (const base of [...new Set(apiCandidates)]) {
        try {
          const response = await fetch(
            `${base}/exchange-rates/current?baseCurrency=USD&quoteCurrency=UZS`,
            {
              credentials: 'include',
              cache: 'no-store',
              signal: controller.signal,
              headers: { Accept: 'application/json' },
            },
          );
          if (!response.ok) continue;
          const payload = (await response.json().catch(() => null)) as
            | { rate?: number | string | null }
            | null;
          const parsed = Number(payload?.rate ?? 0);
          if (Number.isFinite(parsed) && parsed > 0) {
            setUsdRate(parsed);
            return;
          }
        } catch {
          continue;
        }
      }
      setUsdRate(null);
    };

    void loadRate();
    return () => controller.abort();
  }, [isOpen]);

  return usdRate;
}

