import { gatewayApiBase, readJson, toArray } from '../../../../services/branches.api.shared';
import type { BranchWarehouseTransferLineItem } from '../../../../services/branches.api';
import type { EditableOrderLine } from '../../branches-order-details/types';
import type { SearchVariantItem } from '../../branches-order-create/types';
import { toNumber } from '../../branches-order-create/utils';

const SOURCE_WAREHOUSE_ID = 1;

export async function fetchVariantCurrentStock(variantId: number): Promise<string> {
  if (!Number.isInteger(variantId) || variantId <= 0) return '0';
  try {
    const response = await fetch(
      `${gatewayApiBase()}/book-variants/search?limit=50&warehouseId=${SOURCE_WAREHOUSE_ID}&q=${encodeURIComponent(String(variantId))}`,
      { credentials: 'include' },
    );
    if (!response.ok) return '0';
    const payload = await readJson(response);
    const rows = toArray<SearchVariantItem>(payload);
    const matched = rows.find((row) => Number(row.id) === variantId);
    return String(Math.max(0, toNumber(matched?.currentStock)));
  } catch {
    return '0';
  }
}

export async function prefillEditableLines(
  lines: BranchWarehouseTransferLineItem[],
): Promise<EditableOrderLine[]> {
  return Promise.all(
    lines.map(async (line, index) => {
      const sourceStock = await fetchVariantCurrentStock(Number(line.bookVariantId));
      return {
        id: index + 1,
        productCode: String(line.bookVariantId),
        productName: `Variant #${line.bookVariantId}`,
        quantity: String(Math.max(1, Number(line.quantity ?? 1))),
        salePrice: String(Math.max(0, Number(line.incomingUnitPrice ?? 0))),
        sourceStock,
      };
    }),
  );
}

export function validateSelectedBranch(selectedBranchId: string): {
  branchId: number | null;
  message?: string;
} {
  const branchId = Number(selectedBranchId);
  if (!Number.isInteger(branchId) || branchId <= 0) {
    return { branchId: null, message: "Qayerga (fillial) tanlang" };
  }
  return { branchId, message: undefined };
}

export function validateStockForCreateMode(
  editableItems: EditableOrderLine[],
  isEditMode: boolean,
): string | null {
  if (isEditMode) return null;
  const overStockLine = editableItems.find((line) => {
    const sourceStock = Math.max(0, Number(line.sourceStock || '0'));
    const quantity = Math.max(0, Number(line.quantity || '0'));
    return quantity > sourceStock;
  });
  if (!overStockLine) return null;
  return `${overStockLine.productName || 'Mahsulot'} uchun miqdor qoldiqdan oshib ketdi`;
}

export function buildTransferLines(editableItems: EditableOrderLine[]) {
  return editableItems
    .map((line) => {
      const sourceStock = Math.max(0, Number(line.sourceStock || '0'));
      const normalizedQty = Math.max(1, Number(line.quantity || '0'));
      const quantity =
        Number.isFinite(sourceStock) && sourceStock > 0
          ? Math.min(sourceStock, normalizedQty)
          : normalizedQty;
      return {
        bookVariantId: Number(line.productCode),
        quantity,
      };
    })
    .filter(
      (line) => Number.isInteger(line.bookVariantId) && line.bookVariantId > 0,
    );
}
