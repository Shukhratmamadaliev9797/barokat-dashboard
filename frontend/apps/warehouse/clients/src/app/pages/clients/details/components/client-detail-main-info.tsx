import {
  ContainerCard,
  SectionContainer,
  Typography,
} from '@frontend-nx2/ui';
import type { ClientItem } from '../../../../services/clients.api';
import { DetailInfo } from './detail-info';

type Props = {
  client: ClientItem;
};

export function ClientDetailMainInfo({ client }: Props) {
  return (
    <SectionContainer label="Asosiy ma'lumotlar" labelTone="title">
      <div className="space-y-4">
        <ContainerCard
          className="rounded-xl p-4"
          style={{
            borderColor: 'var(--color-slate-border)',
            backgroundColor: 'var(--color-panel)',
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <Typography variant="caption" tone="muted">
                To'liq ism
              </Typography>
              <Typography variant="label" tone="title" className="mt-1">
                {`${client.name} ${client.surname}`.trim() || '-'}
              </Typography>
            </div>
          </div>
        </ContainerCard>

        <div className="grid gap-3 md:grid-cols-2">
          <DetailInfo label="Telefon" value={client.telephone || '-'} />
          <DetailInfo
            label="Qo'shimcha telefon"
            value={client.telephone2 || '-'}
          />
          <DetailInfo label="Manzil" value={client.address || '-'} />
          <DetailInfo
            label="Biriktirilgan hodim"
            value={
              client.assignedUserName ||
              (client.assignedUserId ? `#${client.assignedUserId}` : '-')
            }
          />
        </div>
      </div>
    </SectionContainer>
  );
}
