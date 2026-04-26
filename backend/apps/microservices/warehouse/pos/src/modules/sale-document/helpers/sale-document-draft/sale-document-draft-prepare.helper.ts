import { BadRequestException } from '@nestjs/common';
import type { CreateSaleDocumentDto } from '../../dto/create-sale-document.dto';
import { calculateSaleDocumentDraftTotals } from './sale-document-draft-totals.helper';
import { normalizeDocExchangeRate } from './sale-document-draft-math.helper';
import type { PreparedSaleDocumentDraftPayload } from './sale-document-draft.types';

export function prepareSaleDocumentDraftPayload(
  dto: CreateSaleDocumentDto,
): PreparedSaleDocumentDraftPayload {
  const saleType = dto.saleType ?? 'retail_cash';
  const partyType = dto.partyType ?? 'none';
  const partyId = dto.partyId ?? undefined;
  const currency = dto.currency ?? 'UZS';
  const exchangeRate = normalizeDocExchangeRate(currency, dto.exchangeRate);
  const warehouseId = dto.warehouseId ?? undefined;
  const sellerId = dto.sellerId ?? undefined;
  const receiptMode = dto.receiptMode ?? undefined;
  const paymentChannel = dto.paymentChannel ?? undefined;
  const walletCurrency = dto.walletCurrency ?? undefined;
  const notes = dto.notes?.trim() || undefined;
  const dueDate = dto.dueDate ?? undefined;
  const lines = (dto.lines ?? []).map((x) => ({ ...x }));
  const payments = (dto.payments ?? []).map((x) => ({ ...x }));

  if (partyType === 'none' && partyId != null) {
    throw new BadRequestException('partyType=none bo‘lsa partyId kerak emas');
  }
  const hasValidPartyId = Number.isInteger(partyId) && (partyId as number) > 0;
  if (partyType !== 'none' && !hasValidPartyId) {
    throw new BadRequestException('partyId musbat integer bo‘lishi shart');
  }
  for (const line of lines) {
    if ((line.priceTier ?? 'retail') === 'wholesale' && partyType === 'none') {
      throw new BadRequestException(
        'Wholesale price tier party tanlanmagan savdoda ruxsat etilmaydi',
      );
    }
  }

  const totals = calculateSaleDocumentDraftTotals(lines, payments, currency);
  if (partyType === 'none' && totals.debtTotal > 0) {
    throw new BadRequestException(
      "Haridor/Ta'minotchi tanlanmagan savdoda qarzga yozish mumkin emas",
    );
  }

  return {
    saleType,
    partyType,
    partyId,
    currency,
    exchangeRate,
    warehouseId,
    sellerId,
    receiptMode,
    paymentChannel,
    walletCurrency,
    notes,
    dueDate,
    lines,
    payments,
    totals,
  };
}
