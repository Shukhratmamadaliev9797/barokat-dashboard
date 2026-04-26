import { ContainerCard, SectionContainer, Typography } from '@frontend-nx2/ui';
import type { BranchBalanceCurrency, BranchBalanceRow } from '../types';
import { formatAmount, getCurrencyLabel } from '../utils';

type Props = {
  balanceRows: BranchBalanceRow[];
  balanceLoading: boolean;
};

export function BranchesDetailsBalanceSection({
  balanceRows,
  balanceLoading,
}: Props) {
  return (
    <SectionContainer label="Hisob holati">
      {balanceLoading ? (
        <Typography variant="caption" tone="muted">
          Yuklanmoqda...
        </Typography>
      ) : null}

      <div className="grid gap-3 md:grid-cols-3">
        {(['UZS', 'USD', 'CARD'] as const).map((currency) => {
          const row =
            balanceRows.find((item) => item.currency === currency) ??
            getEmptyBalanceRow(currency);

          return (
            <div key={currency} className="space-y-2">
              <Typography variant="caption" tone="muted">
                {getCurrencyLabel(currency)}
              </Typography>
              <ContainerCard>
                <div className="space-y-1">
                  <Typography variant="caption" tone="muted">
                    Qolgan qarz
                  </Typography>
                  <Typography variant="h6" tone="white">
                    {formatAmount(row.balance)}
                  </Typography>
                </div>
                <div className="mt-3 space-y-2">
                  <Typography variant="caption" tone="muted">
                    Jami kirim: {formatAmount(row.debit)}
                  </Typography>
                  <Typography variant="caption" tone="muted">
                    Jami chiqim: {formatAmount(row.credit)}
                  </Typography>
                </div>
              </ContainerCard>
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}

function getEmptyBalanceRow(currency: BranchBalanceCurrency): BranchBalanceRow {
  return {
    currency,
    debit: 0,
    credit: 0,
    balance: 0,
    txCount: 0,
  };
}
