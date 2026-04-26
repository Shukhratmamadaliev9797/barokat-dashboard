import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { BranchWarehouseTransferItem } from '../../../../services/branches.api';
import { formatDateTime } from '../utils';

export function BranchesTransferDetailsMainInfo({
  item,
  panelStrongStyle,
}: {
  item: BranchWarehouseTransferItem | null;
  panelStrongStyle: {
    borderColor: string;
    backgroundColor: string;
    color: string;
  };
}) {
  if (!item) return null;

  return (
    <div className="grid grid-cols-1 gap-4">
      <SectionContainer label="Asosiy ma'lumotlar" containerStyle={panelStrongStyle}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <InfoCard label="Sana" value={formatDateTime(item.createdAtWorkflow || item.createdAt)} />
          <InfoCard label="Filial" value={`Filial #${item.branchId}`} />
          <InfoCard label="Ombor" value={`Ombor #${item.sourceWarehouseId}`} />
          <InfoCard label="O'tkazuvchi" value={item.createdByUserId || '-'} />
        </div>
      </SectionContainer>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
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
