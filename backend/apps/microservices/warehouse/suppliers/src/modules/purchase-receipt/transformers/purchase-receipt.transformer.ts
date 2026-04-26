import { PurchaseReceipt } from '../entities/purchase-receipt.entity';
import { PurchaseReceiptLine } from '../entities/purchase-receipt-line.entity';
import {
  PurchaseReceiptLineResponseDto,
  PurchaseReceiptResponseDto,
} from '../dto/purchase-receipt-response.dto';
import { PurchaseReceiptListItemDto } from '../dto/purchase-receipt-list-response.dto';

export function toLineResponse(line: PurchaseReceiptLine): PurchaseReceiptLineResponseDto {
  return {
    id: line.id,
    bookVariantId: line.bookVariantId,
    lotNumber: line.lotNumber,
    quantity: line.quantity,
    purchaseCurrency: line.purchaseCurrency,
    exchangeRate: line.exchangeRate,
    supplierPrice: line.supplierPrice,
    extraCostPerUnit: line.extraCostPerUnit,
    incomingPrice: line.incomingPrice,
    wholesalePercent: line.wholesalePercent,
    wholesalePrice: line.wholesalePrice,
    salePrice: line.salePrice,
    retailPrice: line.retailPrice,
    printLabel: line.printLabel,
  };
}

export function toPurchaseReceiptResponse(doc: PurchaseReceipt): PurchaseReceiptResponseDto {
  return {
    id: doc.id,
    documentNumber: doc.documentNumber,
    status: doc.status,
    supplierId: doc.supplierId,
    warehouseId: doc.warehouseId,
    purchaseCurrency: doc.purchaseCurrency,
    exchangeRate: doc.exchangeRate,
    totalExtraCost: doc.totalExtraCost,
    supplierPaymentAmount: doc.supplierPaymentAmount,
    dueDate: doc.dueDate,
    notes: doc.notes,
    confirmedBy: doc.confirmedBy,
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
    lines: (doc.lines ?? []).map(toLineResponse),
  };
}

export function toPurchaseReceiptListItem(
  doc: PurchaseReceipt & {
    lineCount?: number;
    totalQuantity?: string;
    totalAmount?: string;
    supplierName?: string;
  },
): PurchaseReceiptListItemDto {
  return {
    id: doc.id,
    documentNumber: doc.documentNumber,
    status: doc.status,
    supplierId: doc.supplierId,
    warehouseId: doc.warehouseId,
    supplierName: doc.supplierName,
    dueDate: doc.dueDate ?? undefined,
    purchaseCurrency: doc.purchaseCurrency,
    lineCount: doc.lineCount ?? 0,
    totalQuantity: doc.totalQuantity ?? '0',
    totalAmount: doc.totalAmount ?? '0',
    createdAt: doc.createdAt,
  };
}
