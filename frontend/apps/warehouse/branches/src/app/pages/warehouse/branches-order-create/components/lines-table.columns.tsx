import { Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import { formatMoney } from '../../branches-orders/data';
import type { EditableOrderLine } from '../../branches-order-details/types';
import { lineTotalFromEditable } from '../../branches-order-details/utils';
import {
  BranchesOrderPriceCell,
  BranchesOrderQuantityCell,
  BranchesOrderRemoveRowButton,
} from './lines-table.cells';

type BuildLinesTableColumnsParams = {
  mode: 'order' | 'transfer';
  panelStyle: Record<string, string>;
  onRemoveRow: (id: number) => void;
  onUpdateRow: (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => void;
};

export function buildLinesTableColumns({
  mode,
  panelStyle,
  onRemoveRow,
  onUpdateRow,
}: BuildLinesTableColumnsParams): InfoListTableColumn<EditableOrderLine>[] {
  return [
    {
      key: 'product',
      header: 'Mahsulot',
      renderCell: (line: EditableOrderLine) => (
        <Typography as="span" variant="label" tone="title">
          {line.productName || '-'}
        </Typography>
      ),
    },
    {
      key: 'remainingStock',
      header: 'Qoldiq',
      renderCell: (line: EditableOrderLine) => {
        const sourceStock = Math.max(0, Number(line.sourceStock || '0'));
        const selectedQty = Math.max(0, Number(line.quantity || '0'));
        return Math.max(0, sourceStock - selectedQty);
      },
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      renderCell: (line: EditableOrderLine) => (
        <BranchesOrderQuantityCell
          line={line}
          mode={mode}
          panelStyle={panelStyle}
          onUpdateRow={onUpdateRow}
        />
      ),
    },
    {
      key: 'price',
      header: 'Narx',
      renderCell: (line: EditableOrderLine) => (
        <BranchesOrderPriceCell
          line={line}
          mode={mode}
          panelStyle={panelStyle}
          onUpdateRow={onUpdateRow}
        />
      ),
    },
    {
      key: 'total',
      header: 'Umumiy',
      renderCell: (line: EditableOrderLine) => (
        <Typography as="span" variant="label" tone="title">
          {formatMoney(lineTotalFromEditable(line))}
        </Typography>
      ),
    },
    {
      key: 'action',
      header: 'Amal',
      renderCell: (line: EditableOrderLine) => (
        <BranchesOrderRemoveRowButton
          line={line}
          panelStyle={panelStyle}
          onRemoveRow={onRemoveRow}
        />
      ),
    },
  ];
}
