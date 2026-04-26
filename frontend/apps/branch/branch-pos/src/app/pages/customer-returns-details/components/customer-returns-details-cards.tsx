import type { CSSProperties } from 'react';
import { ContainerCard, Typography } from '@frontend-nx2/ui';
import { formatAmount } from '../utils';

type CustomerInfoCardProps = {
  label: string;
  value: string;
  panelStyle: CSSProperties;
};

type PaymentSummaryCardsProps = {
  returnedTotal: number;
  paidTotal: number;
  debtTotal: number;
  currency: string;
  returnedLabel: string;
  paidLabel: string;
  debtLabel: string;
};

export function CustomerInfoCard({
  label,
  value,
  panelStyle,
}: CustomerInfoCardProps) {
  return (
    <div className="rounded-xl border p-3" style={panelStyle}>
      <Typography as="span" variant="caption" tone="muted">
        {label}
      </Typography>
      <Typography as="p" variant="label" tone="title" className="mt-1">
        {value}
      </Typography>
    </div>
  );
}

export function PaymentSummaryCards({
  returnedTotal,
  paidTotal,
  debtTotal,
  currency,
  returnedLabel,
  paidLabel,
  debtLabel,
}: PaymentSummaryCardsProps) {
  return (
    <div
      className="grid gap-2"
      style={{
        gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
      }}
    >
      <ContainerCard>
        <Typography as="span" variant="caption" tone="muted">
          {paidLabel}
        </Typography>
        <Typography as="p" variant="label" tone="title" className="mt-1">
          {formatAmount(paidTotal, currency)}
        </Typography>
      </ContainerCard>
      <ContainerCard>
        <Typography as="span" variant="caption" tone="muted">
          {returnedLabel}
        </Typography>
        <Typography as="p" variant="label" tone="danger" className="mt-1">
          {formatAmount(returnedTotal, currency)}
        </Typography>
      </ContainerCard>
      <ContainerCard>
        <Typography as="span" variant="caption" tone="muted">
          {debtLabel}
        </Typography>
        <Typography as="p" variant="label" tone="title" className="mt-1">
          {formatAmount(debtTotal, currency)}
        </Typography>
      </ContainerCard>
    </div>
  );
}

