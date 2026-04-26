import { useMemo } from 'react';
import {
  InfoListTable,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { SaleBreakdownLine } from '../types/sales-history-details.types';
import {
  formatAmount,
  priceTierLabel,
} from '../utils/sales-history-details.utils';

type SalesHistoryBreakdownTableProps = {
  title: string;
  rows: SaleBreakdownLine[];
  currency: string;
  emptyLabel: string;
};

export function SalesHistoryBreakdownTable({
  title,
  rows,
  currency,
  emptyLabel,
}: SalesHistoryBreakdownTableProps) {
  const rowIndexMap = useMemo(
    () => new Map(rows.map((row, index) => [row.id, index + 1])),
    [rows],
  );

  const columns = useMemo<InfoListTableColumn<SaleBreakdownLine>[]>(
    () => [
      {
        key: 'index',
        header: '#',
        renderCell: (line) => String(rowIndexMap.get(line.id) ?? '-'),
      },
      {
        key: 'product',
        header: 'Mahsulot',
        renderCell: (line) => line.titleSnapshot || `Variant #${line.bookVariantId}`,
      },
      {
        key: 'priceTier',
        header: 'Narx turi',
        renderCell: (line) => priceTierLabel(line.priceTier),
      },
      {
        key: 'quantity',
        header: 'Miqdor',
        renderCell: (line) => String(line.quantity),
      },
      {
        key: 'unitPrice',
        header: 'Narx',
        renderCell: (line) => formatAmount(line.unitPrice, currency),
      },
      {
        key: 'total',
        header: 'Jami',
        renderCell: (line) => formatAmount(line.lineTotal, currency),
      },
    ],
    [currency, rowIndexMap],
  );

  return (
    <div className="space-y-2">
      <Typography as="h3" variant="label" tone="title">
        {title}
      </Typography>
      <InfoListTable
        columns={columns}
        rows={rows}
        rowKey={(line) => line.id}
        emptyLabel={emptyLabel}
        usePagination={false}
      />
    </div>
  );
}
