import { Typography } from '@frontend-nx2/ui';

export type BalanceCardItem = {
  key: string;
  label: string;
  value: number;
};

function formatBalance(value: number) {
  return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 2 }).format(
    Number.isFinite(value) ? value : 0,
  );
}

function resolveCardBorderColor(value: number) {
  if (value > 0) return 'var(--color-success, #22c55e)';
  if (value < 0) return 'var(--color-danger, #ef4444)';
  return 'var(--color-slate-border)';
}

export function SupplierPaymentBalanceCards({
  items,
}: {
  items: BalanceCardItem[];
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
              {formatBalance(item.value)}
            </Typography>
          </div>
        </div>
      ))}
    </div>
  );
}

