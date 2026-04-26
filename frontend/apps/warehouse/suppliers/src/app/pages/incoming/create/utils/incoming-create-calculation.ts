import { formatMoneyInputByCurrency } from '@frontend-nx2/ui';
const USD_MAX_FRACTION_DIGITS = 6;

function toNumber(value: unknown): number {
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

function formatFixed(value: number): string {
  return (Math.round(value * 100) / 100).toFixed(2);
}

function digitsGrouped(value: unknown): string {
  const source = String(value ?? '').replace(/\D/g, '');
  if (!source) return '';
  return (source.replace(/^0+(?=\d)/, '') || '0').replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ' ',
  );
}

function money(value: number, currency: string): string {
  if (currency === 'UZS')
    return digitsGrouped(String(Math.round(Math.max(0, value))));
  const fixed = formatFixed(Math.max(0, value));
  const [intPart = '0', decPart = '00'] = fixed.split('.');
  return `${digitsGrouped(intPart)}.${decPart}`;
}

function editableMoney(value: unknown, currency: string): string {
  if (currency === 'USD') {
    const raw = String(value ?? '');
    const compact = raw.replace(/\s+/g, '');
    if (!compact) return '';

    const lastDot = compact.lastIndexOf('.');
    const lastComma = compact.lastIndexOf(',');
    const separatorIndex = Math.max(lastDot, lastComma);
    const hasSeparator = separatorIndex >= 0;
    const endsWithSeparator =
      compact.endsWith('.') || compact.endsWith(',');

    const integerRaw = hasSeparator
      ? compact.slice(0, separatorIndex)
      : compact;
    const fractionRaw = hasSeparator ? compact.slice(separatorIndex + 1) : '';

    const integerDigits = integerRaw.replace(/[^\d]/g, '');
    const fractionDigits = fractionRaw
      .replace(/[^\d]/g, '')
      .slice(0, USD_MAX_FRACTION_DIGITS);

    if (!integerDigits && !fractionDigits) return '';

    const groupedInteger = (integerDigits.replace(/^0+(?=\d)/, '') || '0').replace(
      /\B(?=(\d{3})+(?!\d))/g,
      ' ',
    );
    if (fractionDigits || endsWithSeparator) {
      return `${groupedInteger}.${fractionDigits}`;
    }
    return groupedInteger;
  }

  return formatMoneyInputByCurrency(
    String(value ?? ''),
    'UZS',
    0,
  );
}

function percent(value: number): string {
  return (Math.round(value * 100) / 100).toFixed(2);
}

export function recalculateIncomingRows(
  rows: any[],
  extraCostInput: string,
  currency: string,
) {
  const totalExtraCost = Math.max(0, toNumber(extraCostInput));
  const totalQuantity = rows.reduce(
    (sum, row) => sum + Math.max(0, toNumber(row.quantity)),
    0,
  );

  return rows.map((row) => {
    const hasQuantityText = String(row.quantity ?? '').trim() !== '';
    const hasSupplierPriceText = String(row.supplierPrice ?? '').trim() !== '';
    const hasIncomingPriceText = String(row.incomingPrice ?? '').trim() !== '';
    const hasWholesalePriceText =
      String(row.wholesalePrice ?? '').trim() !== '';
    const hasSalePriceText = String(row.salePrice ?? '').trim() !== '';
    const hasRetailPriceText = String(row.retailPrice ?? '').trim() !== '';

    const quantity = Math.max(0, toNumber(row.quantity));
    const supplierPrice = Math.max(0, toNumber(row.supplierPrice));
    const supplierAmount = supplierPrice * quantity;

    const extraAmount =
      totalQuantity > 0 ? (totalExtraCost * quantity) / totalQuantity : 0;
    const extraPerUnit = quantity > 0 ? extraAmount / quantity : 0;

    const computedIncomingPrice = supplierPrice + extraPerUnit;
    const manualIncomingPrice = Math.max(0, toNumber(row.incomingPrice));
    const incomingPrice =
      row.incomingPriceManual && hasIncomingPriceText
        ? manualIncomingPrice
        : computedIncomingPrice;

    const incomingAmount = supplierAmount + extraAmount;

    const wholesaleAutoPrice = incomingPrice * 1.1;
    const saleAutoPrice = incomingPrice * 1.11;
    const retailAutoPrice = incomingPrice * 1.12;

    const manualWholesalePrice = Math.max(0, toNumber(row.wholesalePrice));
    const manualSalePrice = Math.max(0, toNumber(row.salePrice));
    const manualRetailPrice = Math.max(0, toNumber(row.retailPrice));

    const wholesalePrice =
      row.wholesalePriceManual && hasWholesalePriceText
        ? manualWholesalePrice
        : wholesaleAutoPrice;
    const salePrice =
      row.salePriceManual && hasSalePriceText ? manualSalePrice : saleAutoPrice;
    const retailPrice =
      row.retailPriceManual && hasRetailPriceText
        ? manualRetailPrice
        : retailAutoPrice;

    const wholesalePercent =
      incomingPrice > 0
        ? ((wholesalePrice - incomingPrice) / incomingPrice) * 100
        : 0;
    const salePercent =
      incomingPrice > 0
        ? ((salePrice - incomingPrice) / incomingPrice) * 100
        : 0;
    const retailPercent =
      incomingPrice > 0
        ? ((retailPrice - incomingPrice) / incomingPrice) * 100
        : 0;

    return {
      ...row,
      quantity: hasQuantityText ? String(Math.round(quantity)) : '',
      supplierPrice: hasSupplierPriceText ? editableMoney(row.supplierPrice, currency) : '',
      supplierAmount:
        hasQuantityText && hasSupplierPriceText
          ? money(supplierAmount, currency)
          : '',
      extraPerUnit: hasQuantityText ? money(extraPerUnit, currency) : '',
      extraAmount: hasQuantityText ? money(extraAmount, currency) : '',
      incomingPrice: row.incomingPriceManual
        ? hasIncomingPriceText
          ? editableMoney(row.incomingPrice, currency)
          : ''
        : hasQuantityText && hasSupplierPriceText
          ? money(incomingPrice, currency)
          : '',
      incomingAmount:
        hasQuantityText && hasSupplierPriceText
          ? money(incomingAmount, currency)
          : '',
      wholesalePercent:
        hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? percent(wholesalePercent)
          : '',
      wholesalePrice: row.wholesalePriceManual
        ? hasWholesalePriceText
          ? editableMoney(row.wholesalePrice, currency)
          : ''
        : hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? money(wholesalePrice, currency)
          : '',
      wholesaleAmount:
        hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? money(wholesalePrice * quantity, currency)
          : '',
      salePercent:
        hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? percent(salePercent)
          : '',
      salePrice: row.salePriceManual
        ? hasSalePriceText
          ? editableMoney(row.salePrice, currency)
          : ''
        : hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? money(salePrice, currency)
          : '',
      saleAmount:
        hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? money(salePrice * quantity, currency)
          : '',
      retailPercent:
        hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? percent(retailPercent)
          : '',
      retailPrice: row.retailPriceManual
        ? hasRetailPriceText
          ? editableMoney(row.retailPrice, currency)
          : ''
        : hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? money(retailPrice, currency)
          : '',
      retailAmount:
        hasQuantityText && (hasSupplierPriceText || hasIncomingPriceText)
          ? money(retailPrice * quantity, currency)
          : '',
    };
  });
}

export function getPercentBadgeStyle(value: string) {
  const parsed = toNumber(value);
  if (parsed > 0) {
    return {
      borderColor: 'var(--color-success, #22c55e)',
      color: 'var(--color-success, #22c55e)',
    };
  }
  if (parsed < 0) {
    return {
      borderColor: 'var(--color-danger, #ef4444)',
      color: 'var(--color-danger, #ef4444)',
    };
  }
  return {
    borderColor: 'var(--color-slate-border)',
    color: 'var(--color-title)',
  };
}
