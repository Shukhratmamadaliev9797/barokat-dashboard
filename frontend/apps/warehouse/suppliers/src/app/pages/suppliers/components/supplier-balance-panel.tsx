import { Card, Typography } from '@frontend-nx2/ui';
import type {
  SupplierAktSverkaResponse,
  SupplierBalanceResponse,
} from '../services/suppliers.api';

type Props = {
  title: string;
  subtitle: string;
  emptyText: string;
  balance: SupplierBalanceResponse | null;
  aktSverka: SupplierAktSverkaResponse | null;
  showHeader?: boolean;
  wrapInCard?: boolean;
};

function formatAmount(value: number) {
  return new Intl.NumberFormat('uz-UZ', { maximumFractionDigits: 2 }).format(
    value || 0,
  );
}

function currencyTitle(code: string) {
  if (code === 'UZS') return "So'm (UZS)";
  if (code === 'USD') return 'Dollar (USD)';
  if (code === 'CARD') return 'Karta (CARD)';
  return code;
}

function balanceStateLabel(balance: number) {
  if (balance === 0) return "Do'kon qarzi/haqqi yo'q";
  return balance < 0 ? "Do'kon haqqi" : "Do'kon qarzi";
}

function balanceStateColor(balance: number) {
  if (balance === 0) return 'var(--color-text-muted, #94a3b8)';
  return balance < 0
    ? 'var(--color-blue, #38bdf8)'
    : 'var(--color-danger, #ef4444)';
}

export function SupplierBalancePanel({
  title,
  subtitle,
  emptyText,
  balance,
  aktSverka,
  showHeader = true,
  wrapInCard = true,
}: Props) {
  const currencies: Array<'UZS' | 'USD' | 'CARD'> = ['UZS', 'USD', 'CARD'];
  const content = (
    <>
      {showHeader ? (
        <div className="space-y-1">
          <Typography variant="label" tone="title">
            {title}
          </Typography>
          <Typography variant="caption" tone="muted">
            {balance?.rows?.length ? subtitle : emptyText}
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
          return (
            <div key={currency} className="space-y-2">
              <Typography variant="caption" tone="muted">
                {currencyTitle(row.currency)}
              </Typography>
              <div
                className="rounded-lg border p-3"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                <div
                  className="text-xs font-body"
                  style={{ color: balanceStateColor(row.balance) }}
                >
                  {balanceStateLabel(row.balance)}
                </div>
                <Typography variant="h6" tone="white">
                  {formatAmount(row.balance)}
                </Typography>
                <div className="mt-3 space-y-2">
                  <Typography variant="caption" tone="muted">
                    Qarzga yozilgan jami: {formatAmount(row.debit)}
                  </Typography>
                  <Typography variant="caption" tone="muted">
                    To'langan jami: {formatAmount(row.credit)}
                  </Typography>
                  <Typography variant="caption" tone="muted">
                    Tranzaksiyalar soni: {txRow.txCount}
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
