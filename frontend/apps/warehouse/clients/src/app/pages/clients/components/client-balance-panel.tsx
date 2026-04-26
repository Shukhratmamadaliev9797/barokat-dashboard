import { Card, Typography } from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import type {
  ClientBalanceResponse,
  ClientReconciliationResponse,
} from '../../services/clients.api';

type Props = {
  title?: string;
  subtitle?: string;
  emptyText?: string;
  balance: ClientBalanceResponse | null;
  aktSverka: ClientReconciliationResponse | null;
  showHeader?: boolean;
  wrapInCard?: boolean;
};

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 2 }).format(
    value || 0,
  );
}

function getClientBalanceLabel(balance: number) {
  if (balance < 0) return 'Xaridor haqqi';
  return 'Xaridor qarzi';
}

export function ClientBalancePanel({
  title,
  subtitle,
  emptyText,
  balance,
  aktSverka,
  showHeader = true,
  wrapInCard = true,
}: Props) {
  const { t } = useTranslation();
  const currencies: Array<'UZS' | 'USD' | 'CARD'> = ['UZS', 'USD', 'CARD'];
  const hasRows = Boolean(balance?.rows?.length);
  const currencyLabels: Record<(typeof currencies)[number], string> = {
    UZS: t('app.clients.balance.currency.uzs'),
    USD: t('app.clients.balance.currency.usd'),
    CARD: t('app.clients.balance.currency.card'),
  };

  const content = (
    <>
      {showHeader ? (
        <div className="space-y-1">
          <Typography variant="label" tone="title">
            {title ?? t('app.clients.balance.title')}
          </Typography>
          <Typography variant="caption" tone="muted">
            {hasRows
              ? (subtitle ?? t('app.clients.balance.subtitle'))
              : (emptyText ?? t('app.clients.balance.empty'))}
          </Typography>
        </div>
      ) : null}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '0.75rem',
        }}
      >
        {currencies.map((currency) => {
          const row = balance?.rows?.find(
            (item) => item.currency === currency,
          ) ?? {
            currency,
            debit: 0,
            credit: 0,
            balance: 0,
          };
          const txRow = aktSverka?.rows?.find(
            (item) => item.currency === currency,
          ) ?? {
            currency,
            txCount: 0,
          };
          const balanceValue = Number(row.balance ?? 0);
          const balanceLabel = getClientBalanceLabel(balanceValue);
          return (
            <div key={currency} className="space-y-2">
              <Typography variant="caption" tone="muted">
                {currencyLabels[row.currency as keyof typeof currencyLabels] ??
                  row.currency}
              </Typography>
              <div
                className="rounded-lg border p-3"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                <div className="space-y-1">
                  <Typography variant="caption" tone="muted">
                    {balanceLabel}
                  </Typography>
                  <Typography variant="h6" tone="white">
                    {formatAmount(Math.abs(balanceValue))}
                  </Typography>
                </div>
                <div className="mt-3 space-y-2">
                  <Typography variant="caption" tone="muted">
                    {t('app.clients.balance.debtAdded')}:{' '}
                    {formatAmount(row.debit)}
                  </Typography>
                  <Typography variant="caption" tone="muted">
                    {t('app.clients.balance.debtPaid')}:{' '}
                    {formatAmount(row.credit)}
                  </Typography>
                  <Typography variant="caption" tone="muted">
                    {t('app.clients.balance.txCount')}: {txRow.txCount}
                  </Typography>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  if (!wrapInCard) {
    return <div className="space-y-3">{content}</div>;
  }

  return (
    <Card
      className="space-y-3 p-4"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel-strong)',
      }}
    >
      {content}
    </Card>
  );
}
