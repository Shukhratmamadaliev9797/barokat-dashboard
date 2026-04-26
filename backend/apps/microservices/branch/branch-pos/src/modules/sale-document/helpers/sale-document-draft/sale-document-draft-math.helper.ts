import { BadRequestException } from '@nestjs/common';
import type { SaleDocumentCurrency } from '../sale-document.enums';

export function round2(value: number): number {
  return Number(value.toFixed(2));
}

export function round4(value: number): number {
  return Number(value.toFixed(4));
}

export function fixed2(value: number): string {
  return round2(value).toFixed(2);
}

export function fixed4(value: number): string {
  return round4(value).toFixed(4);
}

export function normalizeDocExchangeRate(
  currency: SaleDocumentCurrency,
  value?: number,
): number {
  if (currency === 'UZS') return 1;
  const rate = Number(value ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new BadRequestException('USD sale requires exchangeRate > 0');
  }
  return round4(rate);
}

export function normalizePaymentExchangeRate(
  currency: string,
  value?: number,
): number {
  if (currency !== 'USD') return 1;
  const rate = Number(value ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new BadRequestException('USD payment line requires exchangeRate > 0');
  }
  return round4(rate);
}
