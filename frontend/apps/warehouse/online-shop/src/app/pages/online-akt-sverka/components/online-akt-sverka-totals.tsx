import { Typography } from '@frontend-nx2/ui';
import { formatMoney } from '../utils';

type OnlineAktSverkaTotalsProps = {
  debit: number;
  credit: number;
  balance: number;
};

export function OnlineAktSverkaTotals({
  debit,
  credit,
  balance,
}: OnlineAktSverkaTotalsProps) {
  return (
    <div className="mb-3 grid gap-2 md:grid-cols-3">
      <Typography variant="p" tone="default">
        Debet: <strong>{formatMoney(debit)}</strong>
      </Typography>
      <Typography variant="p" tone="default">
        Kredit: <strong>{formatMoney(credit)}</strong>
      </Typography>
      <Typography variant="p" tone="default">
        Qoldiq: <strong>{formatMoney(balance)}</strong>
      </Typography>
    </div>
  );
}
