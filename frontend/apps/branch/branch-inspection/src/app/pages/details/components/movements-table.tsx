import { InfoListTable, type InfoListTableColumn, Typography } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import type { InventoryDocumentMovement } from '../../types/inventory.types';

type MovementsTableProps = {
  rows: InventoryDocumentMovement[];
};

type MovementRow = {
  rowKey: string;
  id: number;
  inventoryDocumentLineId: number;
  bookVariantId: number;
  code: string;
  title: string;
  deltaQuantity: number;
  quantity: number;
  movementDirection: string;
  movementSourceType?: string;
  movementSourceId?: number;
  movedAt: string;
  note?: string;
  order: number;
  actionLabel: string;
  detailsPath?: string;
};

function sourceTypeLabel(row: InventoryDocumentMovement): string {
  const value = row.movementSourceType;
  if (value === 'branch_inventory') {
    const note = String(row.note ?? '').toLowerCase();
    const direction = String(row.movementDirection ?? '').toUpperCase();
    if (direction === 'IN' && note.includes('branch_inventory update')) {
      return "O'tkazma bo'ldi";
    }
    return "Qoldiq o'zgardi";
  }

  switch (value) {
    case 'branch_sale':
      return 'Sotildi';
    case 'branch_sale_return':
      return 'Qaytarildi';
    case 'branch_replenishment':
      return "Kirim bo'ldi";
    case 'branch_manual':
      return "Qo'lda o'zgartirish";
    default:
      return 'Harakat';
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

function resolveDetailsPath(row: InventoryDocumentMovement): string | undefined {
  const sourceId = Number(row.movementSourceId ?? 0);
  if (!Number.isInteger(sourceId) || sourceId <= 0) return undefined;

  switch (row.movementSourceType) {
    case 'branch_sale':
      return `/branch/pos/sales-history/${sourceId}`;
    case 'branch_sale_return':
      return `/branch/pos/customer-returns/${sourceId}`;
    case 'branch_replenishment':
      return `/branch/requests/${sourceId}?tab=submitted`;
    default:
      return undefined;
  }
}

function formatQuantity(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = Math.round(value * 1000) / 1000;
  if (Math.abs(rounded - Math.trunc(rounded)) < 0.0001) {
    return String(Math.trunc(rounded));
  }
  return rounded.toFixed(3);
}

export function MovementsTable({ rows }: MovementsTableProps) {
  const navigate = useNavigate();

  const groupedRows = new Map<string, MovementRow>();

  for (const row of rows) {
    const direction = String(row.movementDirection ?? '').toUpperCase();
    const sourceType = row.movementSourceType ?? '';
    const sourceId = row.movementSourceId ?? `row-${row.id}`;
    const variantId = Number(row.bookVariantId ?? 0);
    const key = `${sourceType}|${sourceId}|${variantId}|${direction}`;
    const quantity = Math.abs(Number(row.deltaQuantity ?? 0));

    const current = groupedRows.get(key);
    if (!current) {
      groupedRows.set(key, {
        rowKey: key,
        id: Number(row.id),
        inventoryDocumentLineId: Number(row.inventoryDocumentLineId),
        bookVariantId: variantId,
        code: row.code,
        title: row.title,
        deltaQuantity: Number.isFinite(Number(row.deltaQuantity))
          ? Number(row.deltaQuantity)
          : 0,
        quantity: Number.isFinite(quantity) ? quantity : 0,
        movementDirection: row.movementDirection,
        movementSourceType: row.movementSourceType,
        movementSourceId: row.movementSourceId,
        movedAt: row.movedAt,
        note: row.note,
        order: 0,
        actionLabel: sourceTypeLabel(row),
        detailsPath: resolveDetailsPath(row),
      });
      continue;
    }

    current.deltaQuantity += Number.isFinite(Number(row.deltaQuantity))
      ? Number(row.deltaQuantity)
      : 0;
    current.quantity += Number.isFinite(quantity) ? quantity : 0;

    if (new Date(row.movedAt).getTime() > new Date(current.movedAt).getTime()) {
      current.movedAt = row.movedAt;
    }
  }

  const tableRows: MovementRow[] = Array.from(groupedRows.values())
    .sort((a, b) => new Date(b.movedAt).getTime() - new Date(a.movedAt).getTime())
    .map((row, index) => ({
      ...row,
      order: index + 1,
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
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {formatQuantity(row.quantity)}
        </Typography>
      ),
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={tableRows}
      rowKey={(row) => row.rowKey}
      onRowClick={(row) => {
        if (!row.detailsPath) return;
        navigate(row.detailsPath);
      }}
      emptyLabel="Reviziya davomida harakatlar topilmadi"
    />
  );
}
