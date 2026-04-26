import { InfoListTable, type InfoListTableColumn, Typography } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import type { InventoryDocumentMovement } from '../../types/inventory.types';

type MovementsTableProps = {
  rows: InventoryDocumentMovement[];
};

type MovementRow = InventoryDocumentMovement & {
  order: number;
  actionLabel: string;
  detailsPath?: string;
};

function sourceTypeLabel(value?: string): string {
  switch (value) {
    case 'sale':
    case 'warehouse_sale':
      return 'Sotildi';
    case 'sale_return':
    case 'warehouse_sale_return':
      return 'Qaytarildi';
    case 'purchase_receipt':
    case 'warehouse_purchase_receipt':
      return "Kirim bo'ldi";
    case 'supplier_return':
    case 'warehouse_supplier_return':
      return "Ta'minotchiga qaytarish";
    case 'branch_replenishment':
    case 'warehouse_branch_replenishment':
      return "O'tkazma";
    case 'manual':
    case 'warehouse_manual':
      return "Qo'lda o'zgartirish";
    case 'inventory_document':
    case 'warehouse_inventory':
      return "Qoldiq yangilandi";
    default:
      return 'Harakat';
  }
}

function resolveDetailsPath(row: InventoryDocumentMovement): string | undefined {
  const sourceId = Number(row.movementSourceId ?? 0);
  if (!Number.isInteger(sourceId) || sourceId <= 0) return undefined;

  switch (row.movementSourceType) {
    case 'sale':
    case 'warehouse_sale':
      return `/pos/sales-history/${sourceId}`;
    case 'sale_return':
    case 'warehouse_sale_return':
      return `/pos/customer-returns/${sourceId}`;
    case 'purchase_receipt':
    case 'warehouse_purchase_receipt':
      return `/suppliers/incoming/${sourceId}`;
    case 'supplier_return':
    case 'warehouse_supplier_return':
      return `/suppliers/returns/${sourceId}`;
    case 'branch_replenishment':
    case 'warehouse_branch_replenishment':
      return `/main-warehouse/branches/orders/${sourceId}`;
    default:
      return undefined;
  }
}

function formatMovedAt(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('uz-UZ', {
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function MovementsTable({ rows }: MovementsTableProps) {
  const navigate = useNavigate();

  const visibleRows = rows.filter(
    (row) =>
      row.movementSourceType !== 'inventory_document' &&
      row.movementSourceType !== 'warehouse_inventory',
  );

  const tableRows: MovementRow[] = visibleRows.map((row, index) => ({
    ...row,
    order: index + 1,
    actionLabel: sourceTypeLabel(row.movementSourceType),
    detailsPath: resolveDetailsPath(row),
  }));

  const columns: InfoListTableColumn<MovementRow>[] = [
    {
      key: 'order',
      header: '#',
      width: '64px',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.order}
        </Typography>
      ),
    },
    {
      key: 'movedAt',
      header: 'Vaqt',
      width: '160px',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {formatMovedAt(row.movedAt)}
        </Typography>
      ),
    },
    {
      key: 'actionLabel',
      header: 'Jarayonda nima bo‘ldi',
      width: '170px',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.actionLabel}
        </Typography>
      ),
    },
    {
      key: 'title',
      header: 'Mahsulot',
      width: '320px',
      renderCell: (row) => (
        <Typography variant="label" tone="title" className="truncate">
          {row.title}
        </Typography>
      ),
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      align: 'right',
      width: '100px',
      renderCell: (row) => {
        const quantity = Math.abs(Number(row.deltaQuantity ?? 0));
        return (
          <Typography variant="label" tone="title">
            {quantity}
          </Typography>
        );
      },
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={tableRows}
      rowKey={(row) => row.id}
      onRowClick={(row) => {
        if (!row.detailsPath) return;
        navigate(row.detailsPath);
      }}
      emptyLabel="Reviziya davomida harakatlar topilmadi"
    />
  );
}
