import {
  ContainerCard,
  InfoListTable,
  SectionContainer,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import type { OnlineOrderRow } from '../../branches-orders/data';
import { formatMoney, lineTotal } from '../../branches-orders/data';

type BranchesOrderItemsTableProps = {
  order: OnlineOrderRow;
  orderItemsSum: number;
};

export function BranchesOrderItemsTable({
  order,
  orderItemsSum,
}: BranchesOrderItemsTableProps) {
  const productTypesCount = new Set(
    order.items.map((line) => `${line.productCode}|${line.productName}`),
  ).size;
  const totalQuantity = order.items.reduce(
    (sum, line) => sum + Number(line.quantity ?? 0),
    0,
  );

  const rows = order.items.map((line, index) => ({
    id: `${order.id}-${line.id}`,
    index: index + 1,
    productCode: line.productCode,
    productName: line.productName,
    quantity: line.quantity,
    salePrice: line.salePrice,
    total: lineTotal(line),
  }));
  type ItemRow = (typeof rows)[number];

  const columns: InfoListTableColumn<ItemRow>[] = [
    {
      key: 'index',
      header: '#',
      width: '72px',
      renderCell: (row: ItemRow) => row.index,
    },
    {
      key: 'productCode',
      header: 'Kod',
      renderCell: (row: ItemRow) => row.productCode,
    },
    {
      key: 'productName',
      header: 'Mahsulot',
      renderCell: (row: ItemRow) => row.productName,
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      align: 'right',
      renderCell: (row: ItemRow) => row.quantity,
    },
    {
      key: 'salePrice',
      header: 'Narx',
      align: 'right',
      renderCell: (row: ItemRow) => formatMoney(row.salePrice),
    },
    {
      key: 'total',
      header: 'Umumiy summa',
      align: 'right',
      renderCell: (row: ItemRow) => formatMoney(row.total),
    },
  ];

  return (
    <>
      <div className="mb-3 flex items-center justify-between gap-3">
        <Typography variant="label" tone="title">
          Mahsulotlar ro'yxati
        </Typography>
      </div>
      <InfoListTable
        columns={columns}
        rows={rows}
        rowKey={(row: ItemRow) => row.id}
        showOrderColumn={false}
        showCodeColumn={false}
        usePagination={false}
      />
      <SectionContainer label="Umumiy ko'rinish" className="mt-3">
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          <ContainerCard style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel)' }}>
            <Typography variant="caption" tone="muted">
              Mahsulot turlari
            </Typography>
            <Typography variant="label" tone="title">
              {productTypesCount}
            </Typography>
          </ContainerCard>
          <ContainerCard style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel)' }}>
            <Typography variant="caption" tone="muted">
              Jami miqdor
            </Typography>
            <Typography variant="label" tone="title">
              {totalQuantity}
            </Typography>
          </ContainerCard>
          <ContainerCard style={{ borderColor: 'var(--color-slate-border)', backgroundColor: 'var(--color-panel)' }}>
            <Typography variant="caption" tone="muted">
              Jami summa
            </Typography>
            <Typography variant="label" tone="title">
              {formatMoney(orderItemsSum)}
            </Typography>
          </ContainerCard>
        </div>
      </SectionContainer>
    </>
  );
}
