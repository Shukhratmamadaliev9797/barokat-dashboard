import { InfoListTable, type InfoListTableColumn, SectionContainer } from '@frontend-nx2/ui';
import type { SaleDocumentLine } from '../types';
import { formatAmount, priceTierLabel } from '../utils';

type Row = {
  id: number;
  title: string;
  priceTier: string;
  quantity: number;
  unitPrice: number;
  lineDiscount: number;
  lineTotal: number;
};

type Props = {
  title: string;
  rows: SaleDocumentLine[];
  currency: string;
  emptyLabel: string;
};

export function CustomerReturnsProductsTable({
  title,
  rows,
  currency,
  emptyLabel,
}: Props) {
  const tableRows: Row[] = rows.map((line) => ({
    id: line.id,
    title: line.titleSnapshot || `Variant #${line.bookVariantId}`,
    priceTier: priceTierLabel(line.priceTier),
    quantity: Number(line.quantity ?? 0),
    unitPrice: Number(line.unitPrice ?? 0),
    lineDiscount: Number(line.lineDiscount ?? 0),
    lineTotal: Number(line.lineTotal ?? 0),
  }));

  const columns: InfoListTableColumn<Row>[] = [
    { key: 'title', header: 'Mahsulot', renderCell: (row) => row.title },
    { key: 'priceTier', header: 'Narx turi', width: '140px', renderCell: (row) => row.priceTier },
    { key: 'quantity', header: 'Miqdor', width: '120px', renderCell: (row) => row.quantity },
    {
      key: 'unitPrice',
      header: 'Narx',
      width: '170px',
      align: 'right',
      renderCell: (row) => formatAmount(Number(row.unitPrice ?? 0), currency),
    },
    {
      key: 'lineDiscount',
      header: 'Chegirma',
      width: '170px',
      align: 'right',
      renderCell: (row) => formatAmount(Number(row.lineDiscount ?? 0), currency),
    },
    {
      key: 'lineTotal',
      header: 'Jami',
      width: '170px',
      align: 'right',
      renderCell: (row) => formatAmount(Number(row.lineTotal ?? 0), currency),
    },
  ];

  return (
    <SectionContainer label={title}>
      <InfoListTable<Row>
        rows={tableRows}
        columns={columns}
        rowKey={(row) => row.id}
        emptyLabel={emptyLabel}
        usePagination={false}
      />
    </SectionContainer>
  );
}
