import { InfoListTable, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { InventoryDetail } from '../../services/inventory-data.api';
import { formatDate, formatNumber } from '../utils/inventory-detail-format.utils';

type Batch = InventoryDetail['batches'][number];

type Props = {
  rows: Batch[];
  onOpenReceipt: (receiptId: number) => void;
};

const incomingColumns: InfoListTableColumn<Batch>[] = [
  { key: 'receivedAt', header: 'Sana', renderCell: (batch) => formatDate(batch.receivedAt) },
  { key: 'supplierName', header: "Ta'minotchi", renderCell: (batch) => batch.supplierName },
  { key: 'quantity', header: 'Miqdor', renderCell: (batch) => formatNumber(batch.quantity) },
  {
    key: 'costPrice',
    header: 'Kirim narxi',
    renderCell: (batch) => `${batch.costPrice} ${batch.purchaseCurrency}`,
  },
  {
    key: 'total',
    header: 'Jami',
    renderCell: (batch) =>
      `${formatNumber(batch.quantity * batch.costPriceValue)} ${batch.purchaseCurrency}`,
  },
];

export function InventoryDetailIncomingTable({ rows, onOpenReceipt }: Props) {
  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        Kirim ro'yxati
      </Typography>
      <InfoListTable
        columns={incomingColumns}
        rows={rows}
        rowKey={(batch) => batch.id}
        emptyLabel="Kirimlar topilmadi."
        onRowClick={(batch) => {
          const receiptId = Number(batch.purchaseReceiptId ?? batch.id ?? 0);
          if (receiptId > 0) onOpenReceipt(receiptId);
        }}
      />
    </div>
  );
}
