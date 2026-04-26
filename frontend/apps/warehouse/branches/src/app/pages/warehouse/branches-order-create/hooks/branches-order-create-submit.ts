import { updateSubmittedBranchReplenishmentRequest } from '../../../../services/branches.api';
import {
  gatewayApiBase,
  readJson,
  toErrorMessage,
  toObject,
} from '../../../../services/branches.api.shared';
import type { EditableOrderLine } from '../../branches-order-details/types';

type SubmitBranchesOrderCreateParams = {
  selectedBranchId: string;
  editableItems: EditableOrderLine[];
  isEditMode: boolean;
  editRequestId: number | null;
  sourceWarehouseId: number;
};

type SubmitBranchesOrderCreateResult = {
  success: boolean;
  message?: string;
};

export async function submitBranchesOrderCreate({
  selectedBranchId,
  editableItems,
  isEditMode,
  editRequestId,
  sourceWarehouseId,
}: SubmitBranchesOrderCreateParams): Promise<SubmitBranchesOrderCreateResult> {
  const branchId = Number(selectedBranchId);
  if (!Number.isInteger(branchId) || branchId <= 0) {
    return { success: false, message: "Qayerga (fillial) tanlang" };
  }

  const lines = editableItems
    .map((line) => ({
      bookVariantId: Number(line.productCode),
      requestedQuantity: Math.max(1, Number(line.quantity || '0')),
      transferUnitPrice: Math.max(0, Number(line.salePrice || '0')),
    }))
    .filter((line) => Number.isInteger(line.bookVariantId) && line.bookVariantId > 0);

  if (lines.length === 0) {
    return {
      success: false,
      message: "Tanlangan mahsulotlar to'ldirilishi shart",
    };
  }

  try {
    if (isEditMode && editRequestId) {
      await updateSubmittedBranchReplenishmentRequest(editRequestId, {
        sourceWarehouseId,
        lines: lines.map((line) => ({
          bookVariantId: line.bookVariantId,
          requestedQuantity: line.requestedQuantity,
          transferUnitPrice: line.transferUnitPrice,
        })),
      });
      return { success: true };
    }

    const createResponse = await fetch(
      `${gatewayApiBase()}/branches/${branchId}/replenishment-requests`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          sourceWarehouseId: 1,
          originType: 'warehouse_direct_sale',
          lines,
        }),
      },
    );

    const createPayload = await readJson(createResponse);
    if (!createResponse.ok) {
      throw new Error(toErrorMessage(createPayload, "Buyurtma yaratib bo'lmadi"));
    }

    const created = toObject<{ id?: number }>(createPayload);
    const createdId = Number(created?.id);
    if (!Number.isInteger(createdId) || createdId <= 0) {
      throw new Error('Yaratilgan buyurtma ID topilmadi');
    }

    const approveResponse = await fetch(
      `${gatewayApiBase()}/replenishment-requests/${createdId}/approve`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({}),
      },
    );

    const approvePayload = await readJson(approveResponse);
    if (!approveResponse.ok) {
      throw new Error(toErrorMessage(approvePayload, "Buyurtmani tasdiqlab bo'lmadi"));
    }

    return { success: true };
  } catch (errorValue) {
    return {
      success: false,
      message:
        errorValue instanceof Error
          ? errorValue.message
          : "Buyurtmani saqlab bo'lmadi",
    };
  }
}
