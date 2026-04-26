import type { CSSProperties } from 'react';
import { ContainerCard, Typography } from '@frontend-nx2/ui';
import { formatAmount } from '../utils/customer-returns-details.utils';

type CustomerInfoCardProps = {
  label: string;
  value: string;
  panelStyle: CSSProperties;
};

type PaymentSummaryCardsProps = {
  returnedTotal: number;
  paidTotal: number;
  remainingTotal: number;
  debtTotal: number;
  currency: string;
  isPartialReturn: boolean;
  returnedLabel: string;
  paidLabel: string;
  remainingLabel: string;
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
  remainingTotal,
  debtTotal,
  currency,
  isPartialReturn,
  returnedLabel,
  paidLabel,
  remainingLabel,
  debtLabel,
}: PaymentSummaryCardsProps) {
  return (
    <div
      className="grid gap-2"
      style={{
        gridTemplateColumns: isPartialReturn
          ? 'repeat(4, minmax(0, 1fr))'
          : 'repeat(3, minmax(0, 1fr))',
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
      {isPartialReturn ? (
        <ContainerCard>
          <Typography as="span" variant="caption" tone="muted">
            {remainingLabel}
          </Typography>
          <Typography as="p" variant="label" tone="title" className="mt-1">
            {formatAmount(remainingTotal, currency)}
          </Typography>
        </ContainerCard>
      ) : null}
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
