import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { InventorySummary } from '../types/inventory-create.types';

type Props = {
  countedAtLabel: string;
  currentUserName: string;
  summary: InventorySummary;
  selectedCount: number;
};

export function InventoryCreateMetaSections({
  countedAtLabel,
  currentUserName,
  selectedCount,
  summary,
}: Props) {
  return (
    <>
      <SectionContainer label="Asosiy ma'lumotlar" containerClassName="!p-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <ContainerCard>
            <Typography variant="caption" tone="muted">Foydalanuvchi</Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {currentUserName}
            </Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">Inventarizatsiya sanasi va vaqti</Typography>
            <Typography as="div" variant="label" tone="title" className="mt-1">
              {countedAtLabel}
            </Typography>
          </ContainerCard>
        </div>
      </SectionContainer>

      <SectionContainer label="Yakuniy ko'rsatkichlar" containerClassName="!p-3">
        <div
          style={{
            display: 'grid',
            gap: '12px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          }}
        >
          <ContainerCard>
            <Typography variant="caption" tone="muted">Satrlar soni</Typography>
            <Typography variant="h5" tone="white">{selectedCount}</Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">Tizim soni</Typography>
            <Typography variant="h5" tone="white">{summary.system}</Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">Sanalgan son</Typography>
            <Typography variant="h5" tone="white">{summary.counted}</Typography>
          </ContainerCard>
          <ContainerCard>
            <Typography variant="caption" tone="muted">Farq (miqdor)</Typography>
            <Typography variant="h5" tone="white">{summary.diff}</Typography>
          </ContainerCard>
        </div>
      </SectionContainer>
    </>
  );
}
