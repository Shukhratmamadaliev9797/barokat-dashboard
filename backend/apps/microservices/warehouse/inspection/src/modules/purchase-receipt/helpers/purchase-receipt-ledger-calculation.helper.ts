import { BadRequestException } from '@nestjs/common';
import type { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';

export function resolvePurchaseReceiptRate(
  currency: string,
  rawRate?: string,
): number {
  if (currency !== 'USD') return 1;
  const rate = Number(rawRate ?? 0);
  if (!Number.isFinite(rate) || rate <= 0) {
    throw new BadRequestException(
      'USD purchase receipt requires exchangeRate > 0',
    );
  }
  return rate;
}

export function calculatePurchaseReceiptTotal(
  lines: PurchaseReceiptLine[],
): number {
  return Number(
    lines
      .reduce(
        (sum, line) => sum + Number(line.incomingPrice ?? 0) * line.quantity,
        0,
      )
      .toFixed(2),
  );
}

export function calculatePurchaseReceiptSupplierSubtotal(
  lines: PurchaseReceiptLine[],
): number {
  return Number(
    lines
      .reduce(
        (sum, line) => sum + Number(line.supplierPrice ?? 0) * line.quantity,
        0,
      )
      .toFixed(2),
  );
}

export function calculatePurchaseReceiptExtraCostTotal(
  lines: PurchaseReceiptLine[],
  totalExtraCostRaw?: string,
): number {
  const declared = Number(totalExtraCostRaw ?? 0);
  if (Number.isFinite(declared) && declared > 0) {
    return Number(declared.toFixed(2));
  }

  return Number(
    lines
      .reduce(
        (sum, line) => sum + Number(line.extraCostPerUnit ?? 0) * line.quantity,
        0,
      )
      .toFixed(2),
  );
}
