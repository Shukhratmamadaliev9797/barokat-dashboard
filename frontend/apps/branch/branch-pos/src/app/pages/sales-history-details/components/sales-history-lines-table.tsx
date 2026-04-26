import { useMemo } from 'react';
import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { SaleDocumentLine } from '../types/sales-history-details.types';
import {
  formatAmount,
  priceTierLabel,
} from '../utils/sales-history-details.utils';

type SalesHistoryLinesTableProps = {
  lines: SaleDocumentLine[];
  currency: string;
};

export function SalesHistoryLinesTable({
  lines,
  currency,
}: SalesHistoryLinesTableProps) {
  const lineColumns = useMemo<InfoListTableColumn<SaleDocumentLine>[]>(
    () => [
      {
        key: 'product',
        header: 'Mahsulot',
        renderCell: (line) =>
          line.titleSnapshot || `Variant #${line.bookVariantId}`,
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
        key: 'discount',
        header: 'Chegirma',
        renderCell: (line) => formatAmount(line.lineDiscount, currency),
      },
      {
        key: 'total',
        header: 'Jami',
        renderCell: (line) => formatAmount(line.lineTotal, currency),
      },
    ],
    [currency],
  );

  return (
    <InfoListTable
      columns={lineColumns}
      rows={lines}
      rowKey={(line) => line.id}
      emptyLabel="Qatorlar topilmadi"
      usePagination={false}
    />
  );
}
