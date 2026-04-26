import type {
  SaleReturnListResponseDto,
  SaleReturnResponseDto,
} from '../dto/sale-return-response.dto';
import type { SaleReturnDocument } from '../entities/sale-return-document.entity';

export function toSaleReturnResponse(doc: SaleReturnDocument): SaleReturnResponseDto {
  return {
    id: doc.id,
    documentNumber: doc.documentNumber,
    saleDocumentId: doc.saleDocumentId ?? null,
    mode: doc.mode,
    partyType: doc.partyType,
    partyId: doc.partyId ?? null,
    currency: doc.currency,
    exchangeRate: toNum(doc.exchangeRate),
    refundTotal: toNum(doc.refundTotal),
    refundMethod: doc.refundMethod ?? null,
    status: doc.status,
    approvedBy: doc.approvedBy ?? null,
    reason: doc.reason ?? null,
    lines: (doc.lines ?? [])
      .filter((line) => line.isActive !== false)
      .map((line) => ({
        id: line.id,
        saleDocumentLineId: line.saleDocumentLineId ?? null,
        bookVariantId: line.bookVariantId,
        quantity: line.quantity,
        refundPrice: toNum(line.refundPrice),
        refundTotal: toNum(line.refundTotal),
        restockMode: line.restockMode,
      })),
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

export function toSaleReturnList(
  docs: SaleReturnDocument[],
  count: number,
  page: number,
  limit: number,
): SaleReturnListResponseDto {
  return {
    count,
    results: docs.map((doc) => toSaleReturnResponse(doc)),
    page,
    limit,
    totalPages: Math.ceil(count / limit) || 1,
  };
}

function toNum(value: unknown): number {
  const n = Number(value ?? 0);
  if (!Number.isFinite(n)) return 0;
  return Number(n.toFixed(2));
}
