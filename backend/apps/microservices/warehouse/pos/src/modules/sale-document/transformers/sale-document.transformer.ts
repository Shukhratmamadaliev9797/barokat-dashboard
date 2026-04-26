import type {
  SaleDocumentListItemDto,
  SaleDocumentResponseDto,
} from '../dto/sale-document-response.dto';
import type { SaleDocument } from '../entities/sale-document.entity';

export function toSaleDocumentResponse(doc: SaleDocument): SaleDocumentResponseDto {
  const lines = (doc.lines ?? []).filter((line) => line.isActive !== false);
  const payments = (doc.payments ?? []).filter((payment) => payment.isActive !== false);

  return {
    id: doc.id,
    documentNumber: doc.documentNumber,
    status: doc.status,
    saleType: doc.saleType,
    partyType: doc.partyType,
    partyId: doc.partyId ?? null,
    currency: doc.currency,
    exchangeRate: toNum(doc.exchangeRate),
    warehouseId: doc.warehouseId ?? null,
    sellerId: doc.sellerId ?? null,
    receiptMode: doc.receiptMode ?? null,
    paymentChannel: doc.paymentChannel ?? null,
    walletCurrency: doc.walletCurrency ?? null,
    subtotal: toNum(doc.subtotal),
    discountTotal: toNum(doc.discountTotal),
    taxTotal: 0,
    grandTotal: toNum(doc.grandTotal),
    paidTotal: toNum(doc.paidTotal),
    debtTotal: toNum(doc.debtTotal),
    changeAmount: 0,
    notes: doc.notes ?? null,
    dueDate: doc.dueDate ?? null,
    confirmedAt: doc.confirmedAt ?? null,
    confirmedBy: doc.confirmedBy ?? null,
    archivedAt: doc.archivedAt ?? null,
    archivedBy: doc.archivedBy ?? null,
    archiveNote: doc.archiveNote ?? null,
    lines: lines.map((line) => ({
      id: line.id,
      bookVariantId: line.bookVariantId,
      barcodeSnapshot: line.barcodeSnapshot ?? null,
      titleSnapshot: line.titleSnapshot ?? null,
      quantity: line.quantity,
      unitPrice: toNum(line.unitPrice),
      lineDiscount: toNum(line.lineDiscount),
      lineTotal: toNum(line.lineTotal),
      priceTier: line.priceTier,
      costPriceFifo: line.costPriceFifo == null ? null : toNum(line.costPriceFifo),
      profitAmount: line.profitAmount == null ? null : toNum(line.profitAmount),
      isReturned: line.isReturned,
      returnedQuantity: line.returnedQuantity,
      reservedQuantity: line.reservedQuantity,
    })),
    payments: payments.map((payment) => ({
      id: payment.id,
      method: payment.method,
      currency: payment.currency,
      amount: toNum(payment.amount),
      exchangeRate: toNum(payment.exchangeRate),
      amountInUzs: toNum(payment.amountInUzs),
      externalRef: payment.externalRef ?? null,
      notes: payment.notes ?? null,
    })),
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function toSaleDocumentListItem(
  doc: SaleDocument,
  lineCount: number,
): SaleDocumentListItemDto {
  return {
    id: doc.id,
    documentNumber: doc.documentNumber,
    status: doc.status,
    saleType: doc.saleType,
    partyType: doc.partyType,
    partyId: doc.partyId ?? null,
    currency: doc.currency,
    sellerId: doc.sellerId ?? null,
    receiptMode: doc.receiptMode ?? null,
    paymentChannel: doc.paymentChannel ?? null,
    walletCurrency: doc.walletCurrency ?? null,
    grandTotal: toNum(doc.grandTotal),
    paidTotal: toNum(doc.paidTotal),
    debtTotal: toNum(doc.debtTotal),
    dueDate: doc.dueDate ?? null,
    lineCount,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toNum(value: unknown): number {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return 0;
  return Number(num.toFixed(2));
}
