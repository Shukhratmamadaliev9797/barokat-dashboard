import { useMemo } from 'react';
import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { SaleBreakdownLine } from '../types/customer-returns-details.types';
import {
  formatAmount,
  priceTierLabel,
} from '../utils/customer-returns-details.utils';

type CustomerReturnsProductsTableProps = {
  title: string;
  rows: SaleBreakdownLine[];
  currency: string;
  emptyLabel: string;
};

export function CustomerReturnsProductsTable({
  title,
  rows,
  currency,
  emptyLabel,
}: CustomerReturnsProductsTableProps) {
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
      <div>
        <p className="text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
          {title}
        </p>
      </div>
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
