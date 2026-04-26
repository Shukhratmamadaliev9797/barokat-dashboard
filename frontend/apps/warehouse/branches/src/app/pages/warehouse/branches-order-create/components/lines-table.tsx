import { useMemo } from 'react';
import { InfoListTable, Typography } from '@frontend-nx2/ui';
import { formatMoney } from '../../branches-orders/data';
import type { EditableOrderLine } from '../../branches-order-details/types';
import { buildLinesTableColumns } from './lines-table.columns';

type BranchesOrderLinesTableProps = {
  isCreateMode: boolean;
  mode?: 'order' | 'transfer';
  editableItems: EditableOrderLine[];
  orderItemsSum: number;
  panelStyle: Record<string, string>;
  onRemoveRow: (id: number) => void;
  onUpdateRow: (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => void;
};

export function BranchesOrderLinesTable({
  isCreateMode,
  mode = 'order',
  editableItems,
  orderItemsSum,
  panelStyle,
  onRemoveRow,
  onUpdateRow,
}: BranchesOrderLinesTableProps) {
  if (!isCreateMode) return null;

  const columns = useMemo(
    () =>
      buildLinesTableColumns({
        mode,
        panelStyle,
        onRemoveRow,
        onUpdateRow,
      }),
    [mode, onRemoveRow, onUpdateRow, panelStyle],
  );

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        Tanlangan mahsulotlar <span className="text-red-500">*</span>
      </Typography>
      <InfoListTable
        columns={columns}
        rows={editableItems}
        rowKey={(line: EditableOrderLine) => line.id}
        emptyLabel="Qator qo'shilmagan"
        showCodeColumn={false}
        showOrderColumn={true}
        usePagination={false}
      />
      <div className="flex justify-end">
        <Typography variant="label" tone="title">
          Jami: {formatMoney(orderItemsSum)}
        </Typography>
      </div>
    </div>
  );
}
