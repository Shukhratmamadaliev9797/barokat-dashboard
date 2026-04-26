import { useEffect, useState } from 'react';
import type { OnlineOrderRow } from '../../branches-orders/data';
import type { EditableOrderLine } from '../types';
import { makeEmptyEditableRow } from '../utils';

export function useOrderDetailsEditableItems(
  order: OnlineOrderRow | null,
  isCreateMode: boolean,
) {
  const [editableItems, setEditableItems] = useState<EditableOrderLine[]>([]);

  useEffect(() => {
    if (!isCreateMode || !order) {
      setEditableItems([]);
      return;
    }

    const rows =
      order.items.length > 0
        ? order.items.map((row, index) => ({
            id: index + 1,
            productCode: row.productCode,
            productName: row.productName,
            quantity: String(row.quantity),
            salePrice: String(row.salePrice),
          }))
        : [makeEmptyEditableRow(1)];

    setEditableItems(rows);
  }, [isCreateMode, order]);

  const addEditableRow = () =>
    setEditableItems((prev) => [
      ...prev,
      makeEmptyEditableRow(prev.reduce((m, r) => Math.max(m, r.id), 0) + 1),
    ]);

  const removeEditableRow = (id: number) =>
    setEditableItems((prev) => prev.filter((row) => row.id !== id));

  const updateEditableRow = (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) =>
    setEditableItems((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );

  return {
    editableItems,
    addEditableRow,
    removeEditableRow,
    updateEditableRow,
  };
}
