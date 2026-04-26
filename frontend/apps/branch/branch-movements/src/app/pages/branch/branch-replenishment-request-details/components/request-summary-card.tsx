import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { ReplenishmentRequestResponse } from '../types';
import { formatDateTime } from '../utils';

type RequestSummaryCardProps = {
  request: ReplenishmentRequestResponse;
  branchName: string;
  requestedByLabel: string;
  panelStrongStyle: Record<string, string>;
};

export function RequestSummaryCard({
  request,
  branchName,
  requestedByLabel,
  panelStrongStyle,
}: RequestSummaryCardProps) {
  return (
    <SectionContainer label="Asosiy ma'lumotlar" containerStyle={panelStrongStyle}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard label="Sana" value={formatDateTime(request.requestedAt)} />
        <InfoCard label="Filial" value={branchName || `Filial #${request.branchId}`} />
        <InfoCard
          label="Ombor"
          value={
            request.sourceWarehouseId === 1
              ? 'Asosiy ombor'
              : `Ombor #${request.sourceWarehouseId}`
          }
        />
        <InfoCard label="So'rovchi" value={requestedByLabel} />
      </div>
    </SectionContainer>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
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
