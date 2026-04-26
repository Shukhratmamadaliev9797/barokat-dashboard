import { Typography } from '@frontend-nx2/ui';
import { InfoListTable, type InfoListTableColumn } from '@frontend-nx2/ui';
import type {
  InventoryDocumentLine,
  InventoryDocumentMovement,
} from '../../types/inventory.types';

type LinesTableProps = {
  rows: InventoryDocumentLine[];
  movements: InventoryDocumentMovement[];
  isConfirmed: boolean;
};

type LineRow = InventoryDocumentLine & {
  order: number;
  incomingQuantity: number;
  outgoingQuantity: number;
  countedOriginalQuantity: number;
  finalQuantity: number;
};

type MovementAgg = {
  incoming: number;
  outgoing: number;
};

function roundTo3(value: number): number {
  return Math.round(value * 1000) / 1000;
}

function formatAmount(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = Math.round(value * 100) / 100;
  return rounded.toLocaleString('uz-UZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function formatQuantity(value: number): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = roundTo3(value);
  if (Math.abs(rounded - Math.trunc(rounded)) < 0.0001) {
    return String(Math.trunc(rounded));
  }
  return rounded.toFixed(3);
}

export function LinesTable({ rows, movements, isConfirmed }: LinesTableProps) {
  const movementByVariant = new Map<number, MovementAgg>();

  for (const movement of movements) {
    if (
      movement.movementSourceType === 'inventory_document' ||
      movement.movementSourceType === 'warehouse_inventory'
    ) {
      continue;
    }
    const variantId = Number(movement.bookVariantId);
    const quantity = Math.abs(Number(movement.deltaQuantity ?? 0));
    if (!Number.isFinite(variantId) || variantId <= 0 || !Number.isFinite(quantity)) {
      continue;
    }

    const current = movementByVariant.get(variantId) ?? {
      incoming: 0,
      outgoing: 0,
    };
    if (String(movement.movementDirection).toUpperCase() === 'IN') {
      current.incoming += quantity;
    } else {
      current.outgoing += quantity;
    }
    movementByVariant.set(variantId, current);
  }

  const tableRows: LineRow[] = rows.map((row, index) => {
    const variantId = Number(row.bookVariantId);
    const agg = movementByVariant.get(variantId) ?? { incoming: 0, outgoing: 0 };
    const storedCountedQuantity = Number(row.countedQuantity ?? 0);
    const netDelta = agg.incoming - agg.outgoing;
    const countedOriginalQuantity = storedCountedQuantity;
    const finalQuantity = isConfirmed
      ? countedOriginalQuantity + netDelta
      : countedOriginalQuantity;

    return {
      ...row,
      order: index + 1,
      incomingQuantity: roundTo3(agg.incoming),
      outgoingQuantity: roundTo3(agg.outgoing),
      countedOriginalQuantity: roundTo3(countedOriginalQuantity),
      finalQuantity: roundTo3(finalQuantity),
    };
  });

  const columns: InfoListTableColumn<LineRow>[] = [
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
      key: 'code',
      header: 'Kod',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.code}
        </Typography>
      ),
    },
    {
      key: 'title',
      header: 'Mahsulot',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.title}
        </Typography>
      ),
    },
    {
      key: 'unit',
      header: 'Birlik',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.unit ?? 'dona'}
        </Typography>
      ),
    },
    {
      key: 'systemQuantity',
      header: 'Tizim',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {row.systemQuantity}
        </Typography>
      ),
    },
    {
      key: 'countedQuantity',
      header: 'Sanaldi',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {formatQuantity(row.countedOriginalQuantity)}
        </Typography>
      ),
    },
    {
      key: 'incomingQuantity',
      header: 'Kirim',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title" className="text-green-400">
          {formatQuantity(row.incomingQuantity)}
        </Typography>
      ),
    },
    {
      key: 'outgoingQuantity',
      header: 'Chiqim',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title" className="text-red-400">
          {formatQuantity(row.outgoingQuantity)}
        </Typography>
      ),
    },
    {
      key: 'finalQuantity',
      header: 'Yakuniy qoldiq',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {formatQuantity(row.finalQuantity)}
        </Typography>
      ),
    },
    {
      key: 'differenceQuantity',
      header: 'Farq',
      align: 'right',
      renderCell: (row) => {
        const diff = Number(row.differenceQuantity ?? 0);
        return (
          <Typography
            variant="label"
            tone="title"
            className={
              diff > 0 ? 'text-green-400' : diff < 0 ? 'text-red-400' : ''
            }
          >
            {row.differenceQuantity}
          </Typography>
        );
      },
    },
    {
      key: 'unitCost',
      header: 'Narx',
      align: 'right',
      renderCell: (row) => (
        <Typography variant="label" tone="title">
          {formatAmount(Number(row.unitCost ?? 0))}
        </Typography>
      ),
    },
    {
      key: 'differenceAmount',
      header: 'Farq summasi',
      align: 'right',
      renderCell: (row) => {
        const diff = Number(row.differenceQuantity ?? 0);
        return (
          <Typography
            variant="label"
            tone="title"
            className={
              diff > 0 ? 'text-green-400' : diff < 0 ? 'text-red-400' : ''
            }
          >
            {formatAmount(Number(row.differenceAmount ?? 0))}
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
      emptyLabel="Satrlar topilmadi"
    />
  );
}
