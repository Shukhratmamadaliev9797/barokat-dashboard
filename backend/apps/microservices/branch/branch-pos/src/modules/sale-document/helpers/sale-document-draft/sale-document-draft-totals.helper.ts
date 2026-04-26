import { BadRequestException } from '@nestjs/common';
import type {
  CreateSaleDocumentLineDto,
  CreateSalePaymentLineDto,
} from '../../dto/create-sale-document.dto';
import type { SaleDocumentCurrency } from '../sale-document.enums';
import type { DraftTotals } from './sale-document-draft.types';
import { normalizePaymentExchangeRate, round2 } from './sale-document-draft-math.helper';

export function calculateSaleDocumentDraftTotals(
  lines: CreateSaleDocumentLineDto[],
  payments: CreateSalePaymentLineDto[],
  documentCurrency: SaleDocumentCurrency,
): DraftTotals {
  let subtotal = 0;
  let discountTotal = 0;

  for (const line of lines) {
    const qty = Number(line.quantity);
    const unitPrice = Number(line.unitPrice);
    const lineDiscount = Number(line.lineDiscount ?? 0);
    if (!Number.isFinite(qty) || qty <= 0) throw new BadRequestException('Line quantity invalid');
    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      throw new BadRequestException('Line unitPrice invalid');
    }
    if (!Number.isFinite(lineDiscount) || lineDiscount < 0) {
      throw new BadRequestException('Line discount invalid');
    }
    subtotal += qty * unitPrice;
    discountTotal += lineDiscount;
  }

  subtotal = round2(subtotal);
  discountTotal = round2(discountTotal);
  const maxDiscount = round2(subtotal * 0.1);
  if (discountTotal > maxDiscount + 0.0001) {
    throw new BadRequestException('Total discount cannot exceed 10% of subtotal');
  }

  const taxTotal = 0;
  const grandTotal = round2(Math.max(0, subtotal - discountTotal + taxTotal));
  let paidRaw = 0;

  for (const payment of payments) {
    const amount = Number(payment.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      throw new BadRequestException('Payment amount invalid');
    }
    if (payment.method === 'DEBT_BOOK') continue;

    const rate = normalizePaymentExchangeRate(payment.currency, payment.exchangeRate);
    if (documentCurrency === 'USD') {
      if (payment.currency !== 'USD') {
        throw new BadRequestException(
          'P2 foundation cheklovi: USD sale draft uchun mixed-currency payment hisoblash hali qo‘llab-quvvatlanmaydi',
        );
      }
      paidRaw += amount;
      continue;
    }
    paidRaw += payment.currency === 'USD' ? amount * rate : amount;
  }

  const paidTotal = round2(Math.min(grandTotal, paidRaw));
  const changeAmount = round2(Math.max(0, paidRaw - grandTotal));
  const debtTotal = round2(Math.max(0, grandTotal - paidTotal));
  return {
    subtotal,
    discountTotal,
    taxTotal,
    grandTotal,
    paidTotal,
    debtTotal,
    changeAmount,
  };
}
