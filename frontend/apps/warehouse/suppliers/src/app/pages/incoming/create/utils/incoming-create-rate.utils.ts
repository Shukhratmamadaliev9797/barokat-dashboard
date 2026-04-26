function padThousands(value: string): string {
  const normalized = value.replace(/^0+(?=\d)/, '') || '0';
  return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function isLikelyUsdUzsRate(value: unknown): boolean {
  const numeric = Number(value ?? 0);
  return Number.isFinite(numeric) && numeric > 100;
}

function bt(value: unknown): string {
  const raw = String(value ?? '').replace(/[^\d.,]/g, '').replace(/,/g, '.');
  const [intPart = '', decimalPart = ''] = raw.split('.');
  const grouped = padThousands(intPart);
  const decimals = decimalPart.slice(0, 4);
  return decimals ? `${grouped}.${decimals}` : grouped;
}

function getStoredUsdRateDefault(): string {
  if (typeof window === 'undefined') return '';

  const sources = [
    window.localStorage.getItem('suppliers_incoming_usd_rate'),
    window.localStorage.getItem('exchange_rate_usd_uzs'),
  ];

  for (const value of sources) {
    const parsed = Number(
      String(value ?? '').replace(/\s/g, '').replace(',', '.'),
    );
    if (isLikelyUsdUzsRate(parsed)) return bt(String(parsed));
  }

  return '';
}

export {
  bt,
  getStoredUsdRateDefault,
  isLikelyUsdUzsRate,
};

