import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { BranchItem } from '../../../../services/branches.api';

type Props = {
  branch: BranchItem;
  fullAddress: string;
};

export function BranchesDetailsBasicInfoSection({ branch, fullAddress }: Props) {
  return (
    <SectionContainer label="Asosiy ma'lumotlar">
      <div className="grid gap-3 md:grid-cols-2">
        <div className="md:col-span-2">
          <InfoCard label="Fillial nomi" value={branch.name} />
        </div>

        <InfoCard label="Telefon" value={branch.phoneNumber || '-'} />
        <InfoCard label="Email" value={branch.email || '-'} />

        <div className="md:col-span-2">
          <InfoCard label="Manzil" value={fullAddress} />
        </div>
      </div>
    </SectionContainer>
  );
}

type InfoCardProps = {
  label: string;
  value: string;
};

function InfoCard({ label, value }: InfoCardProps) {
  return (
    <ContainerCard>
      <Typography as="span" variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography as="p" variant="label" tone="title">
        {value}
      </Typography>
    </ContainerCard>
  );
}
