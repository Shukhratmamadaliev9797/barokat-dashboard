export function parseMoney(value: string) {
  return Number(value.replace(/\./g, '').replace(/,/g, '').replace(/[^\d]/g, ''));
}

export function formatMoney(value: string, currency: 'UZS' | 'USD') {
  const digits = value.replace(/\D/g, '');
  if (!digits) return '';
  return Number(digits).toLocaleString(currency === 'USD' ? 'en-US' : 'de-DE');
}
