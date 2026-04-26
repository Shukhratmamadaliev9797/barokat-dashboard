import type { CSSProperties } from 'react';
import type { OnlineOrderRow } from '../../online-orders/types/online-orders.types';
import type { EditableOrderLine } from '../types/online-order-details.types';

export type OnlineOrderDetailsLinesTableProps = {
  order: OnlineOrderRow;
  isCreateMode: boolean;
  editableItems: EditableOrderLine[];
  panelStyle: CSSProperties;
  onAddEditableRow: () => void;
  onRemoveEditableRow: (id: number) => void;
  onUpdateEditableRow: (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => void;
};

export type EditableRow = EditableOrderLine & { rowNumber: number };

export type ReadRow = {
  id: number;
  rowNumber: number;
  productCode: string;
  productName: string;
  quantity: number;
  originalPrice: number;
  discountPrice: number;
  salePrice: number;
  total: number;
};
