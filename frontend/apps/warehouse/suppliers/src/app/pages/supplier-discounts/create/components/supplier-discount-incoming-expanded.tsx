import { Typography } from '@frontend-nx2/ui';
import type { IncomingLine } from '../types';
import { formatMoney, formatQuantity } from '../utils';

type SupplierDiscountIncomingExpandedProps = {
  incomingId: number;
  lines: IncomingLine[];
  loadingIncomingId: number | null;
};

export function SupplierDiscountIncomingExpanded({
  incomingId,
  lines,
  loadingIncomingId,
}: SupplierDiscountIncomingExpandedProps) {
  if (loadingIncomingId === incomingId) {
    return (
      <div className="px-3 py-2">
        <Typography as="span" variant="caption" tone="muted">
          Kirim mahsulotlari yuklanmoqda...
        </Typography>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="px-3 py-2">
        <Typography as="span" variant="caption" tone="muted">
          Ushbu kirim uchun mahsulot topilmadi.
        </Typography>
      </div>
    );
  }

  return (
    <div className="px-3 py-2">
      <div className="overflow-x-auto">
        <div className="min-w-[760px] space-y-1">
          <div
            className="grid items-center gap-3 rounded-md px-2 py-1.5 text-xs"
            style={{
              backgroundColor: 'var(--color-panel)',
              gridTemplateColumns: 'minmax(0,1fr) 140px 140px 140px',
            }}
          >
            <Typography as="span" variant="caption" tone="muted" className="font-semibold">
              Mahsulot
            </Typography>
            <Typography as="span" variant="caption" tone="muted" className="text-right font-semibold">
              Miqdor
            </Typography>
            <Typography as="span" variant="caption" tone="muted" className="text-right font-semibold">
              Kirim narxi
            </Typography>
            <Typography as="span" variant="caption" tone="muted" className="text-right font-semibold">
              Umumiy
            </Typography>
          </div>
          {lines.map((line, index) => (
            <div
              key={`${incomingId}-${line.id}`}
              className="grid items-center gap-3 rounded-md px-2 py-1.5"
              style={{
                backgroundColor: index % 2 === 0 ? 'transparent' : 'var(--color-panel-faint)',
                gridTemplateColumns: 'minmax(0,1fr) 140px 140px 140px',
              }}
            >
              <Typography variant="label" tone="title" className="truncate">
                {line.title}
              </Typography>
              <Typography as="span" variant="caption" tone="muted" className="text-right">
                {formatQuantity(line.quantity, line.unit)}
              </Typography>
              <Typography as="span" variant="caption" tone="muted" className="text-right">
                {formatMoney(line.oldPrice)}
              </Typography>
              <Typography as="span" variant="caption" tone="muted" className="text-right">
                {formatMoney(line.totalAmount)}
              </Typography>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
