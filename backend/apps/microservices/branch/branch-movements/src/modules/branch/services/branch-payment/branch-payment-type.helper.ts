import { BadRequestException } from '@nestjs/common';
import { CreateBranchPaymentDto } from '../../dto/create-branch-payment.dto';

export type Currency = 'UZS' | 'USD' | 'CARD';

export function mapPaymentType(
  paymentType: CreateBranchPaymentDto['paymentType'],
  exchangeRate?: number,
): { currency: Currency; paymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD'; exchangeRate: number } {
  if (paymentType === 'SOM') {
    return { currency: 'UZS', paymentMethod: 'CASH_UZS', exchangeRate: 1 };
  }
  if (paymentType === 'KARTA') {
    return { currency: 'CARD', paymentMethod: 'CARD', exchangeRate: 1 };
  }
  const rate = Number(exchangeRate ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new BadRequestException("Dollar to'lovi uchun kurs kiriting");
  }
  return { currency: 'USD', paymentMethod: 'CASH_USD', exchangeRate: rate };
}

export function currencyToPaymentType(currency: unknown): 'SOM' | 'DOLLAR' | 'KARTA' {
  const normalized = String(currency ?? '').toUpperCase();
  if (normalized === 'USD') return 'DOLLAR';
  if (normalized === 'CARD') return 'KARTA';
  return 'SOM';
}
