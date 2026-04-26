import {
  ContainerCard,
  InfoListTable,
  SectionContainer,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { RequestLineTableRow } from '../types';
import { formatMoney } from '../utils';

type RequestLinesSectionProps = {
  lineRows: RequestLineTableRow[];
  totalQuantity: number;
  totalAmount: number;
  notes?: string | null;
};

export function RequestLinesSection({
  lineRows,
  totalQuantity,
  totalAmount,
  notes,
}: RequestLinesSectionProps) {
  const lineColumns = useMemo<InfoListTableColumn<RequestLineTableRow>[]>(
    () => [
      {
        key: 'product',
        header: 'Mahsulot',
        renderCell: (row) => row.product,
      },
      {
        key: 'transferPrice',
        header: "O'tkazma narx",
        align: 'right',
        renderCell: (row) => formatMoney(row.transferPrice),
      },
      {
        key: 'salePrice',
        header: 'Sotish narxi',
        align: 'right',
        renderCell: (row) => formatMoney(row.salePrice),
      },
      {
        key: 'qty',
        header: 'Miqdor',
        align: 'right',
        renderCell: (row) => row.quantity,
      },
      {
        key: 'saleTotal',
        header: 'Jami (sotish)',
        align: 'right',
        renderCell: (row) => formatMoney(row.saleTotal),
      },
    ],
    [],
  );

  return (
    <div className="space-y-3">
      <div className="mb-3 flex items-center justify-between gap-3">
        <Typography variant="label" tone="title">
          Mahsulotlar ro'yxati
        </Typography>
      </div>

      <InfoListTable
        columns={lineColumns}
        rows={lineRows}
        rowKey={(row) => row.id}
        emptyLabel="Mahsulot qatori topilmadi"
        showCodeColumn={false}
        usePagination={false}
      />

      <SectionContainer label="Umumiy ko'rinish" className="mt-3">
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          <MetricCard label="Mahsulot turlari" value={String(lineRows.length)} />
          <MetricCard label="Jami miqdor" value={String(totalQuantity)} />
          <MetricCard label="Jami summa" value={formatMoney(totalAmount)} />
        </div>
      </SectionContainer>

      <SectionContainer label="Izoh" className="mt-3">
        <ContainerCard
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
          }}
        >
          <Typography variant="label" tone="title">
            {notes?.trim() || '-'}
          </Typography>
        </ContainerCard>
      </SectionContainer>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <ContainerCard
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel)',
      }}
    >
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography variant="label" tone="title">
        {value}
      </Typography>
    </ContainerCard>
  );
}
