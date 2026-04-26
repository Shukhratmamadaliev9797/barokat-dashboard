import {
  formatMoneyInputByCurrency,
} from '@frontend-nx2/ui';

type Currency = 'USD' | 'UZS';
const USD_MAX_FRACTION_DIGITS = 6;

function asText(value: unknown): string {
  return String(value ?? '').trim();
}

function parseLooseNumber(value: unknown): number {
  const raw = String(value ?? '').trim();
  if (!raw) return 0;

  const compact = raw.replace(/\s/g, '');
  const lastDot = compact.lastIndexOf('.');
  const lastComma = compact.lastIndexOf(',');

  let normalized = compact;
  if (lastDot >= 0 && lastComma >= 0) {
    const decimalSeparator = lastDot > lastComma ? '.' : ',';
    const groupSeparator = decimalSeparator === '.' ? ',' : '.';
    normalized = compact.replace(new RegExp(`\\${groupSeparator}`, 'g'), '');
    if (decimalSeparator === ',') normalized = normalized.replace(',', '.');
  } else if (lastComma >= 0) {
    const parts = compact.split(',');
    if (parts.length === 2 && parts[1].length <= USD_MAX_FRACTION_DIGITS) {
      normalized = `${parts[0]}.${parts[1]}`;
    } else {
      normalized = compact.replace(/,/g, '');
    }
  } else {
    normalized = compact.replace(/,/g, '');
  }

  normalized = normalized.replace(/[^\d.]/g, '');
  const firstDot = normalized.indexOf('.');
  if (firstDot >= 0) {
    normalized =
      normalized.slice(0, firstDot + 1) +
      normalized.slice(firstDot + 1).replace(/\./g, '');
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

function getDigits(value: unknown): string {
  return String(value ?? '').replace(/\D/g, '');
}

function padThousands(value: string): string {
  const normalized = value.replace(/^0+(?=\d)/, '') || '0';
  return normalized.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

function formatFixed2(value: number): string {
  return (Math.round(value * 100) / 100).toFixed(2);
}

function mt(value: unknown): boolean {
  if (value == null) return false;
  const text = asText(value);
  return text !== '' && text !== '-';
}

function qe(value: unknown): string | undefined {
  if (!value) return undefined;
  const date = new Date(value as string);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toLocaleString('uz-UZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function extractVariantUnit(row: any): string {
  const firstPart = String(row?.variantText ?? '').split('·')[0]?.trim();
  if (!firstPart) return '';
  const unit = firstPart.toLowerCase();
  const knownUnits = ['gram', 'dona', 'qadoq', 'shtuk', 'upakovka'];
  return knownUnits.includes(unit) ? firstPart : '';
}

function resolveSelectedUnit(product: any, selectedProduct: any): string {
  const selectedUnit = asText(selectedProduct?.unit);
  if (selectedUnit) return selectedUnit;
  const productUnit = asText(product?.unit);
  if (productUnit) return productUnit;
  if (selectedProduct?.itemType === 'book' || product?.itemType === 'book') {
    return 'dona';
  }
  return extractVariantUnit(product) || 'dona';
}

function Re(id: number) {
  return {
    id,
    barcode: '',
    title: '',
    unit: 'dona',
    stock: '0',
    batch: '',
    quantity: '',
    supplierPrice: '',
    supplierAmount: '',
    extraPerUnit: '',
    extraAmount: '',
    incomingPrice: '',
    incomingAmount: '',
    wholesalePercent: '',
    wholesalePrice: '',
    wholesaleAmount: '',
    salePercent: '',
    salePrice: '',
    saleAmount: '',
    retailPercent: '',
    retailPrice: '',
    retailAmount: '',
    incomingPriceManual: false,
    wholesalePriceManual: false,
    salePriceManual: false,
    retailPriceManual: false,
    printLabel: false,
  };
}

function y(value: unknown): number {
  return parseLooseNumber(value);
}

function gt(value: number): string {
  return formatFixed2(value);
}

function Ce(value: number): string {
  return formatFixed2(value);
}

function ht(value: unknown): string {
  return getDigits(value);
}

function ye(value: unknown): string {
  const digits = getDigits(value);
  if (!digits) return '';
  return padThousands(digits);
}

function yt(value: unknown): string {
  const raw = String(value ?? '').replace(/[^\d.,]/g, '').replace(/,/g, '.');
  if (!raw) return '';
  const [intPart = '', decimalPart = ''] = raw.split('.');
  const grouped = ye(intPart);
  const decimals = decimalPart.slice(0, 2);
  return decimals ? `${grouped}.${decimals}` : grouped;
}

function formatUsdInputLoose(value: unknown): string {
  const raw = String(value ?? '');
  const compact = raw.replace(/\s+/g, '');
  if (!compact) return '';

  const lastDot = compact.lastIndexOf('.');
  const lastComma = compact.lastIndexOf(',');
  const separatorIndex = Math.max(lastDot, lastComma);
  const hasSeparator = separatorIndex >= 0;
  const endsWithSeparator = compact.endsWith('.') || compact.endsWith(',');

  const integerRaw = hasSeparator ? compact.slice(0, separatorIndex) : compact;
  const fractionRaw = hasSeparator ? compact.slice(separatorIndex + 1) : '';

  const integerDigits = integerRaw.replace(/[^\d]/g, '');
  const fractionDigits = fractionRaw
    .replace(/[^\d]/g, '')
    .slice(0, USD_MAX_FRACTION_DIGITS);

  if (!integerDigits && !fractionDigits) return '';

  const groupedInteger = ye(integerDigits || '0');
  if (fractionDigits || endsWithSeparator) return `${groupedInteger}.${fractionDigits}`;
  return groupedInteger;
}

function J(value: unknown, currency: Currency): string {
  if (currency === 'USD') return formatUsdInputLoose(value);
  return formatMoneyInputByCurrency(
    String(value ?? ''),
    currency,
    0,
  );
}

function C(value: number, currency: Currency): string {
  if (currency === 'UZS') return ye(String(Math.round(Math.max(0, value))));
  const [intPart = '0', decimalPart = '00'] = formatFixed2(Math.max(0, value)).split('.');
  return `${ye(intPart)}.${decimalPart}`;
}

function je(value: number, currency: Currency): string {
  return `${C(value, currency)} ${currency}`;
}

function Be(value: unknown, currency: Currency): string {
  if (currency === 'USD') return formatUsdInputLoose(value);
  return formatMoneyInputByCurrency(
    String(value ?? ''),
    currency,
    0,
  );
}

function Oe(value: unknown): number {
  return parseLooseNumber(value);
}

function ze(value: unknown): number {
  return parseLooseNumber(value);
}

export {
  Be,
  C,
  Ce,
  J,
  Oe,
  Re,
  gt,
  ht,
  je,
  mt,
  qe,
  resolveSelectedUnit,
  y,
  ye,
  yt,
  ze,
};
