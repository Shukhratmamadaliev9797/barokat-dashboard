import { ContainerCard, SectionContainer } from '@frontend-nx2/ui';
import type { SaleDocumentDetails } from '../types/sales-history-details.types';
import {
  formatAmount,
  formatDateTime,
  partyTypeLabel,
  resolveFromRecord,
  resolveSellerName,
  statusLabel,
} from '../utils/sales-history-details.utils';

export function SalesInfoSection({ data }: { data: SaleDocumentDetails }) {
  return (
    <SectionContainer label="Savdo ma'lumoti">
      <div
        className="grid gap-3"
        style={{
          gridTemplateColumns: `repeat(${data.currency === 'USD' ? 6 : 5}, minmax(0, 1fr))`,
        }}
      >
        <InfoCard label="Savdo ID" value={data.documentNumber || `SAL-${data.id}`} />
        <InfoCard label="Holati" value={statusLabel(data.status)} />
        <InfoCard label="Sotilgan sana" value={formatDateTime(data.createdAt)} />
        <InfoCard label="Sotuvchi" value={resolveSellerName(data)} />
        <InfoCard label="Valyuta" value={data.currency} />
        {data.currency === 'USD' ? (
          <InfoCard label="Valyuta kursi" value={String(data.exchangeRate)} />
        ) : null}
      </div>
    </SectionContainer>
  );
}

export function PartyInfoSection({
  partyName,
  partyPhone,
  partyType,
}: {
  partyName: string;
  partyPhone: string;
  partyType: string;
}) {
  return (
    <SectionContainer label="Haridor ma'lumoti">
      <div className="grid gap-3 md:grid-cols-3">
        <InfoCard label="Haridor ismi" value={partyName} />
        <InfoCard label="Telefon" value={partyPhone} />
        <InfoCard label="Tanlangan tur" value={partyTypeLabel(partyType)} />
      </div>
    </SectionContainer>
  );
}

export function PaymentInfoSection({ data }: { data: SaleDocumentDetails }) {
  const isParty = data.partyType !== 'none' && Number(data.partyId ?? 0) > 0;
  return (
    <SectionContainer label="To'lov ma'lumotlari">
      {isParty ? (
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}
        >
          <InfoCard label="Umumiy summa" value={formatAmount(data.grandTotal, data.currency)} />
          <InfoCard label="Chegirma" value={formatAmount(data.discountTotal, data.currency)} />
          <InfoCard label="Qancha to'landi" value={formatAmount(data.paidTotal, data.currency)} />
          <InfoCard label="Qancha qoldi" value={formatAmount(data.debtTotal, data.currency)} />
          <InfoCard
            label="Muddat"
            value={resolveFromRecord(data, [
              'paymentDueDate',
              'dueDate',
              'deadline',
              'muddat',
              'creditDueDate',
            ])}
          />
        </div>
      ) : (
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}
        >
          <InfoCard label="Umumiy mahsulotlar summasi" value={formatAmount(data.subtotal, data.currency)} />
          <InfoCard label="Chegirma" value={formatAmount(data.discountTotal, data.currency)} />
          <InfoCard label="To'landi" value={formatAmount(data.paidTotal, data.currency)} />
        </div>
      )}
    </SectionContainer>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <ContainerCard>
      <p className="text-xs" style={{ color: 'var(--color-muted)' }}>
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
        {value}
      </p>
    </ContainerCard>
  );
}
