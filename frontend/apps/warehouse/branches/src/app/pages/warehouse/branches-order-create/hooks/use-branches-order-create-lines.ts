import { useMemo, type Dispatch, type SetStateAction } from 'react';
import type { EditableOrderLine } from '../../branches-order-details/types';
import { lineTotalFromEditable } from '../../branches-order-details/utils';
import type { SearchVariantItem } from '../types';
import { resolveItemPrice, toNumber } from '../utils';

type UseBranchesOrderCreateLinesParams = {
  editableItems: EditableOrderLine[];
  setEditableItems: Dispatch<SetStateAction<EditableOrderLine[]>>;
};

type UseBranchesOrderCreateLinesResult = {
  orderItemsSum: number;
  addLine: (item: SearchVariantItem) => void;
  removeLineByItem: (item: SearchVariantItem) => void;
  updateEditableRow: (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => void;
  removeEditableRow: (id: number) => void;
};

function resolveVariantKey(item: SearchVariantItem): string {
  return String(item.id);
}

export function useBranchesOrderCreateLines({
  editableItems,
  setEditableItems,
}: UseBranchesOrderCreateLinesParams): UseBranchesOrderCreateLinesResult {
  const orderItemsSum = useMemo(
    () => editableItems.reduce((sum, row) => sum + lineTotalFromEditable(row), 0),
    [editableItems],
  );

  const addLine = (item: SearchVariantItem) => {
    const price = resolveItemPrice(item);
    const variantKey = resolveVariantKey(item);
    const sourceStock = String(Math.max(0, toNumber(item.currentStock)));

    setEditableItems((prev) => {
      const existing = prev.find((row) => row.productCode === variantKey);
      if (existing) {
        return prev.map((row) =>
          row.id === existing.id
            ? {
                ...row,
                quantity: String(Math.max(1, Number(row.quantity || '0')) + 1),
                sourceStock,
              }
            : row,
        );
      }

      return [
        ...prev,
        {
          id: prev.reduce((max, row) => Math.max(max, row.id), 0) + 1,
          productCode: variantKey,
          productName: item.productName?.trim() || item.title?.trim() || `Variant #${item.id}`,
          quantity: '1',
          salePrice: String(price),
          sourceStock,
        },
      ];
    });
  };

  const removeLineByItem = (item: SearchVariantItem) => {
    const variantKey = resolveVariantKey(item);
    setEditableItems((prev) => prev.filter((row) => row.productCode !== variantKey));
  };

  const updateEditableRow = (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => {
    setEditableItems((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  const removeEditableRow = (id: number) => {
    setEditableItems((prev) => prev.filter((row) => row.id !== id));
  };

  return {
    orderItemsSum,
    addLine,
    removeLineByItem,
    updateEditableRow,
    removeEditableRow,
  };
}
