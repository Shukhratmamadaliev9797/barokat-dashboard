import type {
  SupplierDiscountLineResponseDto,
  SupplierDiscountListItemDto,
  SupplierDiscountResponseDto,
} from '../dto/supplier-discount-response.dto';
import type { SupplierDiscount } from '../entities/supplier-discount.entity';
import type { SupplierDiscountLine } from '../entities/supplier-discount-line.entity';

function pick<T = unknown>(row: Record<string, unknown>, ...keys: string[]): T | undefined {
  for (const key of keys) {
    if (row[key] !== undefined) return row[key] as T;
  }
  return undefined;
}

export function toSupplierDiscountLineResponse(
  line: SupplierDiscountLine,
): SupplierDiscountLineResponseDto {
  return {
    id: line.id,
    bookVariantId: line.bookVariantId,
    productName: line.productName,
    unit: line.unit,
    quantity: line.quantity,
    oldPrice: line.oldPrice,
    newPrice: line.newPrice,
    oldLineTotal: line.oldLineTotal,
    newLineTotal: line.newLineTotal,
  };
}

export function toSupplierDiscountResponse(
  item: SupplierDiscount & { supplierName?: string; purchaseReceiptNumber?: string },
): SupplierDiscountResponseDto {
  const row = item as unknown as Record<string, unknown>;
  return {
    id: Number(pick(row, 'id') ?? 0),
    documentNumber: String(
      pick(row, 'documentNumber', 'document_number') ?? '',
    ),
    supplierId: Number(pick(row, 'supplierId', 'supplier_id') ?? 0),
    supplierName:
      (pick<string>(row, 'supplierName') ?? '').toString().trim() || undefined,
    purchaseReceiptId: Number(
      pick(row, 'purchaseReceiptId', 'purchase_receipt_id') ?? 0,
    ),
    purchaseReceiptNumber:
      (pick<string>(row, 'purchaseReceiptNumber') ?? '').toString().trim() ||
      undefined,
    warehouseName: String(pick(row, 'warehouseName', 'warehouse_name') ?? ''),
    discountDate: new Date(
      String(pick(row, 'discountDate', 'discount_date') ?? new Date().toISOString()),
    ),
    purchaseCurrency: String(
      pick(row, 'purchaseCurrency', 'purchase_currency') ?? 'UZS',
    ),
    exchangeRate:
      (pick<string>(row, 'exchangeRate', 'exchange_rate') ?? '')
        .toString()
        .trim() || undefined,
    discountPercent: String(pick(row, 'discountPercent', 'discount_percent') ?? '0'),
    oldTotalAmount: String(pick(row, 'oldTotalAmount', 'old_total_amount') ?? '0'),
    newTotalAmount: String(pick(row, 'newTotalAmount', 'new_total_amount') ?? '0'),
    discountAmount: String(pick(row, 'discountAmount', 'discount_amount') ?? '0'),
    status: String(pick(row, 'status') ?? ''),
    notes:
      (pick<string>(row, 'notes') ?? '').toString().trim() || undefined,
    confirmedAt: pick(row, 'confirmedAt', 'confirmed_at')
      ? new Date(String(pick(row, 'confirmedAt', 'confirmed_at')))
      : undefined,
    confirmedBy:
      (pick<string>(row, 'confirmedBy', 'confirmed_by') ?? '')
        .toString()
        .trim() || undefined,
    createdAt: new Date(
      String(pick(row, 'createdAt', 'created_at') ?? new Date().toISOString()),
    ),
    updatedAt: new Date(
      String(pick(row, 'updatedAt', 'updated_at') ?? new Date().toISOString()),
    ),
    lines: (item.lines ?? []).map(toSupplierDiscountLineResponse),
  };
}

export function toSupplierDiscountListItem(
  item: SupplierDiscount & { supplierName?: string; purchaseReceiptNumber?: string },
): SupplierDiscountListItemDto {
  const row = item as unknown as Record<string, unknown>;
  return {
    id: Number(pick(row, 'id') ?? 0),
    documentNumber: String(
      pick(row, 'documentNumber', 'document_number') ?? '',
    ),
    supplierId: Number(pick(row, 'supplierId', 'supplier_id') ?? 0),
    supplierName:
      (pick<string>(row, 'supplierName') ?? '').toString().trim() || undefined,
    purchaseReceiptId: Number(
      pick(row, 'purchaseReceiptId', 'purchase_receipt_id') ?? 0,
    ),
    purchaseReceiptNumber:
      (pick<string>(row, 'purchaseReceiptNumber') ?? '').toString().trim() ||
      undefined,
    discountDate: new Date(
      String(pick(row, 'discountDate', 'discount_date') ?? new Date().toISOString()),
    ),
    oldTotalAmount: String(pick(row, 'oldTotalAmount', 'old_total_amount') ?? '0'),
    newTotalAmount: String(pick(row, 'newTotalAmount', 'new_total_amount') ?? '0'),
    discountAmount: String(pick(row, 'discountAmount', 'discount_amount') ?? '0'),
    status: String(pick(row, 'status') ?? ''),
  };
}
