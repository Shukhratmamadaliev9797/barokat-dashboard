import { Button, Typography } from '@frontend-nx2/ui';
import type { ReplenishmentRequestResponse } from '../types';
import { formatRequestStatus, getStatusStyles } from '../utils';

type Props = {
  requestNumber?: string | null;
  status?: ReplenishmentRequestResponse['status'] | null;
  onBack: () => void;
};

export function BranchReplenishmentRequestDetailsHeader({
  requestNumber,
  status,
  onBack,
}: Props) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <Typography variant="h2" tone="white">
            {requestNumber || 'Buyurtma tafsilotlari'}
          </Typography>
          {status ? (
            <span
              className="inline-flex rounded-full border px-3 py-1 text-xs font-semibold"
              style={getStatusStyles(status)}
            >
              {formatRequestStatus(status)}
            </span>
          ) : null}
        </div>
        <Typography variant="caption" tone="muted">
          Filial tomonidan omborga yuborilgan so&apos;rov tafsilotlari
        </Typography>
      </div>
      <Button
        type="button"
        tone="neutral"
        size="sm"
        label="Orqaga"
        onClick={onBack}
      />
    </div>
  );
}
