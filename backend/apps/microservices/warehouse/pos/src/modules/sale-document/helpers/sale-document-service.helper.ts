import { getCurrentExchangeRate } from '@common/utils';
import type { EntityManager } from 'typeorm';
import type { CreateSaleDocumentDto } from '../dto/create-sale-document.dto';
import type { UpdateSaleDocumentDto } from '../dto/update-sale-document.dto';
import type { SaleDocument } from '../entities/sale-document.entity';

export async function applyGlobalUsdExchangeRate(params: {
  manager: EntityManager;
  dto: CreateSaleDocumentDto;
}): Promise<CreateSaleDocumentDto> {
  const { manager, dto } = params;
  if ((dto.currency ?? 'UZS') !== 'USD') return dto;
  const currentRate = (await getCurrentExchangeRate(manager, 'USD', 'UZS')).rate;
  const payments =
    dto.payments?.map((payment) => {
      if (payment.currency !== 'USD') return payment;
      return {
        ...payment,
        exchangeRate: currentRate,
      };
    }) ?? [];

  return {
    ...dto,
    exchangeRate: currentRate,
    payments,
  };
}

export function buildMergedCreateSaleDocumentDto(params: {
  current: SaleDocument;
  dto: UpdateSaleDocumentDto;
}): CreateSaleDocumentDto {
  const { current, dto } = params;
  return {
    documentNumber: dto.documentNumber ?? current.documentNumber,
    saleType: dto.saleType ?? current.saleType,
    partyType: dto.partyType ?? current.partyType,
    partyId: dto.partyId === undefined ? (current.partyId ?? undefined) : (dto.partyId ?? undefined),
    currency: dto.currency ?? current.currency,
    exchangeRate: dto.exchangeRate !== undefined ? dto.exchangeRate : Number(current.exchangeRate ?? 1),
    warehouseId:
      dto.warehouseId === undefined ? (current.warehouseId ?? undefined) : (dto.warehouseId ?? undefined),
    sellerId: dto.sellerId === undefined ? (current.sellerId ?? undefined) : (dto.sellerId ?? undefined),
    receiptMode:
      dto.receiptMode === undefined ? (current.receiptMode ?? undefined) : (dto.receiptMode ?? undefined),
    paymentChannel:
      dto.paymentChannel === undefined
        ? (current.paymentChannel ?? undefined)
        : (dto.paymentChannel ?? undefined),
    walletCurrency:
      dto.walletCurrency === undefined
        ? (current.walletCurrency ?? undefined)
        : (dto.walletCurrency ?? undefined),
    notes: dto.notes === undefined ? current.notes ?? undefined : dto.notes ?? undefined,
    dueDate:
      dto.dueDate === undefined ? (current.dueDate ?? undefined) : (dto.dueDate ?? undefined),
    lines:
      dto.lines ??
      (current.lines ?? []).map((line) => ({
        bookVariantId: line.bookVariantId,
        barcodeSnapshot: line.barcodeSnapshot,
        titleSnapshot: line.titleSnapshot,
        quantity: line.quantity,
        unitPrice: Number(line.unitPrice),
        lineDiscount: Number(line.lineDiscount),
        priceTier: line.priceTier,
      })),
    payments:
      dto.payments ??
      (current.payments ?? []).map((payment) => ({
        method: payment.method,
        currency: payment.currency,
        amount: Number(payment.amount),
        exchangeRate: Number(payment.exchangeRate),
        externalRef: payment.externalRef,
        notes: payment.notes,
      })),
  };
}
