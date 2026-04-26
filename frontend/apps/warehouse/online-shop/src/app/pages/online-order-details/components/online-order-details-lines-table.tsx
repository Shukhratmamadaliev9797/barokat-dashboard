import { useMemo } from 'react';
import { InfoListTable, Typography } from '@frontend-nx2/ui';
import { useTranslation } from 'react-i18next';
import { lineTotal } from '../../online-orders/utils/online-orders.utils';
import {
  buildEditableColumns,
  buildReadColumns,
} from './online-order-details-lines-table.columns';
import type {
  EditableRow,
  OnlineOrderDetailsLinesTableProps,
  ReadRow,
} from './online-order-details-lines-table.types';

export function OnlineOrderDetailsLinesTable({
  order,
  isCreateMode,
  editableItems,
  panelStyle,
  onAddEditableRow,
  onRemoveEditableRow,
  onUpdateEditableRow,
}: OnlineOrderDetailsLinesTableProps) {
  const { t } = useTranslation();
  const inputStyle = {
    backgroundColor: 'var(--color-panel)',
    borderColor: 'var(--color-slate-border)',
    color: 'var(--color-text-primary)',
  } as const;

  const editableRows = useMemo<EditableRow[]>(
    () =>
      editableItems.map((item, index) => ({
        ...item,
        rowNumber: index + 1,
      })),
    [editableItems],
  );

  const readRows = useMemo<ReadRow[]>(
    () =>
      order.items.map((item, index) => ({
        id: item.id,
        rowNumber: index + 1,
        productCode: item.productCode,
        productName: item.productName,
        quantity: item.quantity,
        originalPrice: item.originalPrice,
        discountPrice: item.discountPrice,
        salePrice: item.salePrice,
        total: lineTotal(item),
      })),
    [order.items],
  );

  const editableColumns = useMemo(
    () =>
      buildEditableColumns({
        panelStyle,
        inputStyle,
        onRemoveEditableRow,
        onUpdateEditableRow,
      }),
    [inputStyle, onRemoveEditableRow, onUpdateEditableRow, panelStyle],
  );

  const readColumns = useMemo(() => buildReadColumns(), []);
  const tr = (key: string, fallback: string) => {
    const value = t(key);
    return value && value !== key ? value : fallback;
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 py-1">
        <Typography variant="label" tone="title">
          {tr('onlineOrderDetails.lines.title', "Mahsulotlar ro'yxati")}
        </Typography>
        {isCreateMode ? (
          <button
            type="button"
            onClick={onAddEditableRow}
            className="rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:opacity-80"
            style={panelStyle}
          >
            <Typography as="span" variant="label" tone="title">
              {tr('onlineOrderDetails.lines.addRow', "+ Qator qo'shish")}
            </Typography>
          </button>
        ) : null}
      </div>

      <div className="overflow-hidden">
        {isCreateMode ? (
          <InfoListTable
            columns={editableColumns}
            rows={editableRows}
            rowKey={(row) => row.id}
            emptyLabel="Jadval bo'sh. Qator qo'shing."
          />
        ) : (
          <InfoListTable
            columns={readColumns}
            rows={readRows}
            rowKey={(row) => `${order.id}-${row.id}`}
            emptyLabel="Bu buyurtmaga mahsulot biriktirilmagan."
          />
        )}
      </div>
    </>
  );
}
