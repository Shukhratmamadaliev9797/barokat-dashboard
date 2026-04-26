import { BadRequestException } from '@nestjs/common';
import { CreateBranchPaymentDto } from '../../dto/create-branch-payment.dto';

export type Currency = 'UZS' | 'USD' | 'CARD';

export type OriginalBranchPaymentRow = {
  accountId: number | string;
  amount: string | number;
  currency: string;
  exchangeRate: string | number | null;
  amountInUzs: string | number | null;
  paymentMethod: string;
  transactionDate: string;
  notes: string | null;
  branchId: number | string | null;
  ownerType: string;
  ownerId: number | string | null;
};

export function mapPaymentType(
  paymentType: CreateBranchPaymentDto['paymentType'],
  exchangeRate?: number,
): {
  currency: Currency;
  paymentMethod: 'CASH_UZS' | 'CASH_USD' | 'CARD';
  exchangeRate: number;
} {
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

export function currencyToPaymentType(
  currency: unknown,
): 'SOM' | 'DOLLAR' | 'KARTA' {
  const normalized =
    typeof currency === 'string' && currency.trim().length > 0
      ? currency.toUpperCase()
      : '';
  if (normalized === 'USD') return 'DOLLAR';
  if (normalized === 'CARD') return 'KARTA';
  return 'SOM';
}

export function getMutationAffectedCount(raw: unknown): number {
  if (
    Array.isArray(raw) &&
    raw.length >= 2 &&
    typeof raw[1] === 'number' &&
    Number.isFinite(raw[1])
  ) {
    return raw[1];
  }

  if (Array.isArray(raw)) {
    return raw.length;
  }

  return 0;
}
