import {
  createSupplierReturn,
  updateSupplierReturn,
  type CreateSupplierReturnPayload,
} from '../../services/supplier-returns.api';
import { mapPaymentTypeToApi, toNumber } from '../utils';
import type { ReturnLine } from '../types';

type Params = {
  selectedSupplierId: string;
  paymentType: "So'm" | 'Dollar' | 'Karta';
  lines: ReturnLine[];
};

function mapValidLines(lines: ReturnLine[]): CreateSupplierReturnPayload['lines'] {
  return lines
    .filter((line) => line.productId && toNumber(line.qty) > 0)
    .map((line) => ({
      bookVariantId: line.productId,
      productName: line.product || "Noma'lum mahsulot",
      unit: line.unit,
      quantity: toNumber(line.qty),
      price: toNumber(line.price),
    }));
}

export async function saveSupplierReturnDocument({
  selectedSupplierId,
  paymentType,
  lines,
  isEditMode,
  editReturnId,
}: Params & { isEditMode: boolean; editReturnId: number }) {
  const payload: CreateSupplierReturnPayload = {
    supplierId: Number(selectedSupplierId),
    paymentType: mapPaymentTypeToApi(paymentType),
    warehouseName: 'Asosiy ombor',
    lines: mapValidLines(lines),
  };

  if (isEditMode) {
    await updateSupplierReturn(editReturnId, payload);
    return 'updated' as const;
  }
  await createSupplierReturn(payload);
  return 'created' as const;
}
