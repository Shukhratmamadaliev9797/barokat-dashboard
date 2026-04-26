import { Typography } from '@frontend-nx2/ui';
import { formatAmount, resolveCardBorderColor } from '../utils';

export function BalanceCards({
  items,
}: {
  items: Array<{ key: string; label: string; value: number }>;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {items.map((item) => (
        <div key={item.key} className="space-y-1">
          <Typography variant="caption" tone="muted">
            {item.label}
          </Typography>
          <div
            className="flex min-h-[84px] items-center justify-center rounded-md border px-3 py-4 text-center"
            style={{
              borderColor: resolveCardBorderColor(item.value),
              background: 'var(--color-panel-muted)',
            }}
          >
            <Typography variant="metric" tone="title" className="text-center">
              {formatAmount(item.value)}
            </Typography>
          </div>
        </div>
      ))}
    </div>
  );
}
