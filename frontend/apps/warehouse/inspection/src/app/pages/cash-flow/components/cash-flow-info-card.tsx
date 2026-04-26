import { Typography } from '@frontend-nx2/ui';

type Props = {
  label: string;
  value: string;
};

export function CashFlowInfoCard({ label, value }: Props) {
  return (
    <div
      className="rounded-xl border p-3"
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
    </div>
  );
}
