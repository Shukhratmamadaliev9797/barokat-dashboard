import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { BranchWarehouseTransferItem } from '../../../../services/branches.api';
import { formatCurrency } from '../utils';

export function BranchesTransferDetailsSummary({
  item,
  productTypesCount,
  totalQuantity,
  totalAmount,
  panelStrongStyle,
}: {
  item: BranchWarehouseTransferItem | null;
  productTypesCount: number;
  totalQuantity: number;
  totalAmount: number;
  panelStrongStyle: {
    borderColor: string;
    backgroundColor: string;
    color: string;
  };
}) {
  return (
    <SectionContainer
      label="Umumiy ko'rinish"
      className="mt-3"
      containerStyle={panelStrongStyle}
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <SummaryCard label="Mahsulot turlari" value={String(productTypesCount)} />
        <SummaryCard label="Jami miqdor" value={String(totalQuantity)} />
        <SummaryCard
          label="Jami summa"
          value={formatCurrency(totalAmount || Number(item?.totalIncomingAmount ?? 0))}
        />
      </div>
    </SectionContainer>
  );
}

function SummaryCard({ label, value }: { label: string; value: string }) {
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
