import type {
  SaleBreakdownLine,
  SaleDocumentDetails,
  SaleReturnLineItem,
} from '../types/customer-returns-details.types';

export function buildSaleBreakdown(
  data: SaleDocumentDetails | null,
  linkedReturnLines: SaleReturnLineItem[],
): { returnedProductRows: SaleBreakdownLine[]; remainingProductRows: SaleBreakdownLine[] } {
  if (!data) return { returnedProductRows: [], remainingProductRows: [] };

  const returnedQtyByLineId = new Map<number, number>();
  const returnedAmountByLineId = new Map<number, number>();
  const returnedQtyByVariantId = new Map<number, number>();
  const returnedAmountByVariantId = new Map<number, number>();

  for (const line of linkedReturnLines) {
    const quantity = Number(line.quantity ?? 0);
    const refundTotalAmount = Number(line.refundTotal ?? 0);
    const saleLineId = Number(line.saleDocumentLineId ?? 0);
    const variantId = Number(line.bookVariantId ?? 0);

    if (saleLineId > 0) {
      returnedQtyByLineId.set(
        saleLineId,
        (returnedQtyByLineId.get(saleLineId) ?? 0) + quantity,
      );
      returnedAmountByLineId.set(
        saleLineId,
        (returnedAmountByLineId.get(saleLineId) ?? 0) + refundTotalAmount,
      );
      continue;
    }

    if (variantId > 0) {
      returnedQtyByVariantId.set(
        variantId,
        (returnedQtyByVariantId.get(variantId) ?? 0) + quantity,
      );
      returnedAmountByVariantId.set(
        variantId,
        (returnedAmountByVariantId.get(variantId) ?? 0) + refundTotalAmount,
      );
    }
  }

  const variantQtyPool = new Map(returnedQtyByVariantId);
  const variantAmountPool = new Map(returnedAmountByVariantId);
  const returnedRows: SaleBreakdownLine[] = [];
  const remainingRows: SaleBreakdownLine[] = [];

  for (const saleLine of data.lines) {
    const soldQuantity = Number(saleLine.quantity ?? 0);
    const soldLineTotal = Number(saleLine.lineTotal ?? 0);
    let returnedQuantity = returnedQtyByLineId.get(saleLine.id) ?? 0;
    let returnedLineTotal = returnedAmountByLineId.get(saleLine.id) ?? 0;

    if (returnedQuantity <= 0 && saleLine.bookVariantId > 0) {
      const poolQty = variantQtyPool.get(saleLine.bookVariantId) ?? 0;
      const poolAmount = variantAmountPool.get(saleLine.bookVariantId) ?? 0;
      if (poolQty > 0 || poolAmount > 0) {
        const qtyTaken = Math.min(soldQuantity, Math.max(0, poolQty));
        const amountTaken =
          poolQty > 0
            ? (Math.max(0, poolAmount) * qtyTaken) / poolQty
            : Math.min(soldLineTotal, Math.max(0, poolAmount));
        returnedQuantity = qtyTaken;
        returnedLineTotal = amountTaken;
        variantQtyPool.set(saleLine.bookVariantId, Math.max(0, poolQty - qtyTaken));
        variantAmountPool.set(
          saleLine.bookVariantId,
          Math.max(0, poolAmount - amountTaken),
        );
      }
    }

    const safeReturnedQuantity = Math.max(0, Math.min(soldQuantity, returnedQuantity));
    const proportionalAmount =
      soldQuantity > 0 ? (soldLineTotal * safeReturnedQuantity) / soldQuantity : 0;
    const safeReturnedLineTotal = Math.max(
      0,
      Math.min(soldLineTotal, returnedLineTotal > 0 ? returnedLineTotal : proportionalAmount),
    );

    const remainingQuantity = Math.max(0, soldQuantity - safeReturnedQuantity);
    const remainingLineTotal = Math.max(0, soldLineTotal - safeReturnedLineTotal);

    if (safeReturnedQuantity > 0) {
      returnedRows.push({
        id: saleLine.id,
        bookVariantId: saleLine.bookVariantId,
        titleSnapshot: saleLine.titleSnapshot,
        priceTier: saleLine.priceTier,
        unitPrice: Number(saleLine.unitPrice ?? 0),
        quantity: safeReturnedQuantity,
        lineTotal: safeReturnedLineTotal,
      });
    }

    if (remainingQuantity > 0) {
      remainingRows.push({
        id: saleLine.id,
        bookVariantId: saleLine.bookVariantId,
        titleSnapshot: saleLine.titleSnapshot,
        priceTier: saleLine.priceTier,
        unitPrice: Number(saleLine.unitPrice ?? 0),
        quantity: remainingQuantity,
        lineTotal: remainingLineTotal,
      });
    }
  }

  return { returnedProductRows: returnedRows, remainingProductRows: remainingRows };
}
