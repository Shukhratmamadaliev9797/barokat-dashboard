import { Typography } from '@frontend-nx2/ui';
import type { ReplenishmentRequestResponse } from '../types';
import {
  formatDateTime,
  formatMoney,
  formatRequestStatus,
} from '../utils/branch-replenishment-request-details.utils';

type Props = {
  request: ReplenishmentRequestResponse;
  branchName: string;
  totalQuantity: number;
  totalAmount: number;
};

const panelStrongStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel-strong)',
  color: 'var(--color-title)',
} as const;

export function BranchReplenishmentRequestDetailsSummary({
  request,
  branchName,
  totalQuantity,
  totalAmount,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.5fr_1fr]">
      <div className="rounded-xl border p-4" style={panelStrongStyle}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <SummaryItem label="Sana" value={formatDateTime(request.requestedAt)} />
          <SummaryItem
            label="Filial"
            value={branchName || `Filial #${request.branchId}`}
          />
          <SummaryItem
            label="Ombor"
            value={
              request.sourceWarehouseId === 1
                ? 'Asosiy ombor'
                : `Ombor #${request.sourceWarehouseId}`
            }
          />
          <SummaryItem label="Status" value={formatRequestStatus(request.status)} />
        </div>
      </div>

      <div className="rounded-xl border p-4" style={panelStrongStyle}>
        <div className="grid grid-cols-2 gap-4">
          <SummaryItem label="Mahsulot turlari" value={String(request.lines?.length ?? 0)} />
          <SummaryItem label="Jami miqdor" value={String(totalQuantity)} />
          <SummaryItem
            className="col-span-2"
            label="Umumiy summa"
            value={formatMoney(totalAmount)}
          />
          <SummaryItem
            className="col-span-2"
            label="Izoh"
            value={request.notes?.trim() || '-'}
          />
        </div>
      </div>
    </div>
  );
}

type SummaryItemProps = {
  label: string;
  value: string;
  className?: string;
};

function SummaryItem({ label, value, className }: SummaryItemProps) {
  return (
    <div className={`space-y-1 ${className ?? ''}`.trim()}>
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography variant="label" tone="title">
        {value}
      </Typography>
    </div>
  );
}
