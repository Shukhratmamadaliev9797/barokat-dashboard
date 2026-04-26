import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { OnlineOrderRow } from '../../branches-orders/data';
import { formatDateTime } from '../view-utils';

type BranchesOrderDetailsMainInfoProps = {
  order: OnlineOrderRow;
  panelStrongStyle: Record<string, string>;
  sourceWarehouseId: number | null;
  requestedByLabel: string;
};

function InfoCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <ContainerCard
      style={{
        backgroundColor: 'var(--color-panel)',
        borderColor: 'var(--color-slate-border)',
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

export function BranchesOrderDetailsMainInfo({
  order,
  panelStrongStyle,
  sourceWarehouseId,
  requestedByLabel,
}: BranchesOrderDetailsMainInfoProps) {
  return (
    <SectionContainer label="Asosiy ma'lumotlar" containerStyle={panelStrongStyle}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard label="Sana" value={formatDateTime(order.createdAt)} />
        <InfoCard label="Filial" value={order.customer || '-'} />
        <InfoCard
          label="Ombor"
          value={
            order.warehouse ||
            (sourceWarehouseId ? `Ombor #${sourceWarehouseId}` : '-')
          }
        />
        <InfoCard
          label="So'rovchi"
          value={requestedByLabel || order.operator || '-'}
        />
      </div>
    </SectionContainer>
  );
}
