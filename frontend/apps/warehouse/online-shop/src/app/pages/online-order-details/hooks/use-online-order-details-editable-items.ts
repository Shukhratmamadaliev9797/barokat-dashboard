import { useMemo, useState } from 'react';
import { lineTotal } from '../../online-orders/utils/online-orders.utils';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import type { EditableOrderLine } from '../types/online-order-details.types';
import {
  lineTotalFromEditable,
  makeEmptyEditableRow,
} from '../utils/online-order-details.utils';

export function useOnlineOrderDetailsEditableItems(
  order: OnlineOrderRow | null,
  isCreateMode: boolean,
) {
  const [editableItems, setEditableItems] = useState<EditableOrderLine[]>([]);

  const addEditableRow = () => {
    setEditableItems((prev) => {
      const nextId = prev.reduce((max, row) => Math.max(max, row.id), 0) + 1;
      return [...prev, makeEmptyEditableRow(nextId)];
    });
  };

  const removeEditableRow = (id: number) => {
    setEditableItems((prev) => prev.filter((row) => row.id !== id));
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

  const orderItemsSum = useMemo(() => {
    if (isCreateMode) {
      return editableItems.reduce((sum, row) => sum + lineTotalFromEditable(row), 0);
    }
    if (!order) return 0;
    return order.items.reduce((sum, row) => sum + lineTotal(row), 0);
  }, [editableItems, isCreateMode, order]);

  return {
    editableItems,
    orderItemsSum,
    addEditableRow,
    removeEditableRow,
    updateEditableRow,
  };
}
