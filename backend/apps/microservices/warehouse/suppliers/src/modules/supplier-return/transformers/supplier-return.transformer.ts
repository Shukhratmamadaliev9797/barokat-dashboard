import type {
  SupplierReturnLineResponseDto,
  SupplierReturnListItemDto,
  SupplierReturnResponseDto,
} from '../dto/supplier-return-response.dto';
import type { SupplierReturn } from '../entities/supplier-return.entity';
import type { SupplierReturnLine } from '../entities/supplier-return-line.entity';

export function toSupplierReturnLineResponse(line: SupplierReturnLine): SupplierReturnLineResponseDto {
  return {
    id: line.id,
    bookVariantId: line.bookVariantId,
    productName: line.productName,
    unit: line.unit,
    quantity: line.quantity,
    price: line.price,
    lineTotal: line.lineTotal,
  };
}

export function toSupplierReturnResponse(item: SupplierReturn): SupplierReturnResponseDto {
  return {
    id: item.id,
    documentNumber: item.documentNumber,
    supplierId: item.supplierId,
    warehouseName: item.warehouseName,
    paymentType: item.paymentType,
    returnDate: item.returnDate,
    exchangeRate: item.exchangeRate,
    status: item.status,
    totalAmount: item.totalAmount,
    notes: item.notes,
    confirmedAt: item.confirmedAt,
    confirmedBy: item.confirmedBy,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
    lines: (item.lines ?? []).map(toSupplierReturnLineResponse),
  };
}

export function toSupplierReturnListItem(item: SupplierReturn): SupplierReturnListItemDto {
  return {
    id: item.id,
    documentNumber: item.documentNumber,
    supplierId: item.supplierId,
    status: item.status,
    paymentType: item.paymentType,
    returnDate: item.returnDate,
    totalAmount: item.totalAmount,
    createdAt: item.createdAt,
  };
}

