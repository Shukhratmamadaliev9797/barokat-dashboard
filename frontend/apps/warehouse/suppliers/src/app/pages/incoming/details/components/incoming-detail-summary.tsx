import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { ReceiptDetail } from '../types';
import {
  formatAmountByCurrency,
  formatDateTime,
} from '../utils';

type IncomingDetailSummaryProps = {
  detail: ReceiptDetail;
  supplierName: string;
  onOpenSupplier: () => void;
  confirmedByDisplay: string;
  totalQuantity: number;
  totalIncomingAmount: number;
};

export function IncomingDetailSummary({
  detail,
  supplierName,
  onOpenSupplier,
  confirmedByDisplay,
  totalIncomingAmount,
}: IncomingDetailSummaryProps) {
  const resolvedExchangeRate =
    detail.exchangeRate ??
    detail.lines.find((line) => line.exchangeRate)?.exchangeRate ??
    (detail.purchaseCurrency === 'UZS' ? '1' : '-');

  const renderGrid = (
    items: Array<[string, string]>,
    minColumnWidthPx = 220,
  ) => (
    <div
      style={{
        display: 'grid',
        gap: '12px',
        gridTemplateColumns: `repeat(auto-fit, minmax(${minColumnWidthPx}px, 1fr))`,
      }}
    >
      {items.map(([label, value]) => (
        <ContainerCard
          key={label}
          className="rounded-lg px-3 py-2"
          style={{ borderColor: 'var(--color-slate-border)' }}
        >
          <Typography variant="caption" tone="muted">
            {label}
          </Typography>
          <Typography variant="label" tone="title">
            {value}
          </Typography>
        </ContainerCard>
      ))}
    </div>
  );

  return (
    <div className="space-y-3">
      <SectionContainer label="Ma'lumotlar" labelTone="title">
        {renderGrid([
          ['Sana', formatDateTime(detail.createdAt)],
          ['Tasdiqlagan hodim', confirmedByDisplay],
          ['Valyuta kursi', resolvedExchangeRate],
        ], 220)}
      </SectionContainer>

      <SectionContainer label="Ta'minotchi" labelTone="title">
        <div
          style={{
            display: 'grid',
            gap: '12px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          }}
        >
          <ContainerCard className="rounded-lg px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
            <Typography variant="caption" tone="muted">
              Ta'minotchi
            </Typography>
            <button
              type="button"
              onClick={onOpenSupplier}
              className="text-left"
              style={{ color: 'var(--color-primary)' }}
            >
              <Typography variant="label" tone="title">
                {supplierName}
              </Typography>
            </button>
          </ContainerCard>
          <ContainerCard className="rounded-lg px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
            <Typography variant="caption" tone="muted">
              Kirim summasi
            </Typography>
            <Typography variant="label" tone="title">
              {formatAmountByCurrency(totalIncomingAmount, detail.purchaseCurrency)}
            </Typography>
          </ContainerCard>
          <ContainerCard className="rounded-lg px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
            <Typography variant="caption" tone="muted">
              Ta'minotchiga to'langan miqdor
            </Typography>
            <Typography variant="label" tone="title">
              {formatAmountByCurrency(
                detail.supplierPaymentAmount ?? '0',
                detail.purchaseCurrency,
              )}
            </Typography>
          </ContainerCard>
          <ContainerCard className="rounded-lg px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
            <Typography variant="caption" tone="muted">
              Muddat
            </Typography>
            <Typography variant="label" tone="title">
              {detail.dueDate || '-'}
            </Typography>
          </ContainerCard>
        </div>
      </SectionContainer>

      <SectionContainer label="Qo'shimcha" labelTone="title">
        {renderGrid(
          [
            [
              "Qo'shimcha xarajat",
              formatAmountByCurrency(
                detail.totalExtraCost,
                detail.purchaseCurrency,
              ),
            ],
            ['Izoh', detail.notes || '-'],
          ],
          260,
        )}
      </SectionContainer>
    </div>
  );
}
