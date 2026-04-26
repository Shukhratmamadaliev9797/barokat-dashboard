import { formatMoneyInputByCurrency } from '@frontend-nx2/ui';
import type { CashFlowLine } from '../types/cash-flow-create.types';

export function resolveMoneyCurrency(
  paymentType: CashFlowLine['paymentType'],
): 'UZS' | 'USD' {
  return paymentType === 'Dollar' ? 'USD' : 'UZS';
}

export function formatAmountByPaymentType(
  value: string,
  paymentType: CashFlowLine['paymentType'],
): string {
  const currency = resolveMoneyCurrency(paymentType);
  const maxDigits = currency === 'USD' ? 2 : 0;
  return formatMoneyInputByCurrency(String(value ?? ''), currency, maxDigits);
}

export function createEmptyLine(id: number): CashFlowLine {
  return {
    id,
    action: '',
    paymentType: "So'm",
    flowType: 'Kirim',
    amount: '',
    note: '',
  };
}

export function toPaymentMethod(paymentType: string): 'CASH_UZS' | 'CASH_USD' | 'CARD' {
  if (paymentType === 'Dollar') return 'CASH_USD';
  if (paymentType === 'Karta') return 'CARD';
  return 'CASH_UZS';
}

export function parseAmount(value: string): number {
  const normalized = String(value ?? '').replace(/\s/g, '').replace(/,/g, '.');
  const amount = Number(normalized);
  if (!Number.isFinite(amount)) return 0;
  return amount;
}
