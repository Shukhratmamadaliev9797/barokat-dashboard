import { BadRequestException } from '@nestjs/common';
import { getCurrentExchangeRate } from '@common/utils';
import type { Repository } from 'typeorm';
import { PurchaseReceipt } from '../entities/purchase-receipt.entity';

export function validateSupplierAndPayment(
  supplierId: number,
  supplierPaymentAmount?: number,
  supplierPaymentMethod?: string,
): void {
  if (!Number.isInteger(supplierId) || Number(supplierId) <= 0) {
    throw new BadRequestException("Ta'minotchi tanlanishi shart");
  }
  if (
    Number(supplierPaymentAmount ?? 0) > 0 &&
    !String(supplierPaymentMethod ?? '').trim()
  ) {
    throw new BadRequestException("To'lov usuli tanlanishi shart");
  }
}

export async function assertActiveBookVariants(
  repo: Repository<PurchaseReceipt>,
  ids: number[],
): Promise<void> {
  const uniqueIds = [
    ...new Set(ids.map((value) => Number(value)).filter((value) => value > 0)),
  ];
  if (!uniqueIds.length) return;

  const placeholders = uniqueIds.map((_, index) => `$${index + 1}`).join(', ');
  const rows: Array<{ id: number | string }> = await repo.manager.query(
    `
    SELECT id
    FROM book_variant
    WHERE "isActive" = true
      AND id IN (${placeholders})
    `,
    uniqueIds,
  );

  const found = new Set(rows.map((row) => Number(row.id)));
  const missing = uniqueIds.filter((value) => !found.has(value));
  if (!missing.length) return;

  throw new BadRequestException(
    `Quyidagi bookVariantId lar topilmadi yoki faol emas: ${missing.join(', ')}`,
  );
}

export async function resolveGlobalExchangeRate(
  repo: Repository<PurchaseReceipt>,
  purchaseCurrency: string,
  requestRate?: number,
): Promise<string | undefined> {
  if (purchaseCurrency !== 'USD') {
    if (requestRate == null) return undefined;
    return String(requestRate);
  }

  const manualRate = Number(requestRate ?? 0);
  if (Number.isFinite(manualRate) && manualRate > 0) {
    return String(manualRate);
  }

  const currentRate = (await getCurrentExchangeRate(repo.manager, 'USD', 'UZS'))
    .rate;
  return String(currentRate);
}
