import { ContainerCard, Typography } from '@frontend-nx2/ui';

type Props = {
  label: string;
  value: string;
};

export function SupplierDetailInfoCard({ label, value }: Props) {
  return (
    <ContainerCard
      className="rounded-xl p-3"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel)',
      }}
    >
      <Typography as="span" variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography as="div" variant="label" tone="title" className="mt-1">
        {value || '-'}
      </Typography>
    </ContainerCard>
  );
}
