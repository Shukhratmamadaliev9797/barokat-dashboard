import { useNavigate } from 'react-router-dom';
import type { ProductAktSverkaReportRow } from '../../services/product-akt-sverka.api';
import {
  formatDateTime,
  formatQty,
  resolveOperationLink,
} from '../utils/product-akt-sverka-detail.utils';

type Props = {
  loading: boolean;
  rows: ProductAktSverkaReportRow[];
  saldoDateLabel: string;
  openingBalance: string | number;
  periodIn: string | number;
  periodOut: string | number;
  closingBalance: string | number;
};

function OperationCell({ row }: { row: ProductAktSverkaReportRow }) {
  const navigate = useNavigate();
  const operationLink = resolveOperationLink(row.sourceType, Number(row.sourceId));
  if (!operationLink) {
    return <div className="font-medium text-[var(--color-title)]">{row.operation}</div>;
  }
  return (
    <button
      type="button"
      onClick={() => navigate(operationLink)}
      className="font-medium text-[var(--color-title)] underline decoration-dotted underline-offset-4 hover:opacity-80"
    >
      {row.operation}
    </button>
  );
}

export function ProductAktSverkaReportTable({
  loading,
  rows,
  saldoDateLabel,
  openingBalance,
  periodIn,
  periodOut,
  closingBalance,
}: Props) {
  return (
    <div className="overflow-hidden rounded-lg border" style={{ borderColor: 'var(--color-slate-border)' }}>
      <table className="w-full border-collapse text-sm">
        <thead style={{ backgroundColor: 'var(--color-panel)' }}>
          <tr>
            <th rowSpan={2} className="border px-3 py-2 text-left align-middle" style={{ borderColor: 'var(--color-slate-border)', width: '48%' }}>Operatsiya</th>
            <th rowSpan={2} className="border px-3 py-2 text-center align-middle" style={{ borderColor: 'var(--color-slate-border)', width: '14%' }}>Seriya</th>
            <th rowSpan={2} className="border px-3 py-2 text-center align-middle" style={{ borderColor: 'var(--color-slate-border)', width: '18%' }}>Ta'minotchi/Xaridor</th>
            <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>Miqdor</th>
          </tr>
          <tr>
            <th className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', width: '10%' }}>Kirim</th>
            <th className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)', width: '10%' }}>Chiqim</th>
          </tr>
        </thead>

        <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
          {loading ? (
            <tr>
              <td colSpan={5} className="border px-3 py-8 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                Yuklanmoqda...
              </td>
            </tr>
          ) : (
            <>
              <tr>
                <td className="border px-3 py-2 text-[var(--color-muted)]" style={{ borderColor: 'var(--color-slate-border)' }}>
                  Boshlang'ich holat ({saldoDateLabel})
                </td>
                <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>-</td>
                <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>-</td>
                <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
                  {formatQty(openingBalance)}
                </td>
                <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>-</td>
              </tr>

              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="border px-3 py-8 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                    Ma'lumot topilmadi
                  </td>
                </tr>
              ) : (
                rows.map((row, index) => (
                  <tr key={`${row.sourceType}-${row.sourceId}-${index}`}>
                    <td className="border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>
                      <OperationCell row={row} />
                      <div className="text-xs text-[var(--color-muted)]">{formatDateTime(row.movedAt)}</div>
                    </td>
                    <td className="border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>{row.lotNumber ?? '-'}</td>
                    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>{row.counterparty ?? '-'}</td>
                    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(row.qtyIn)}</td>
                    <td className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(row.qtyOut)}</td>
                  </tr>
                ))
              )}
            </>
          )}
        </tbody>

        <tfoot style={{ backgroundColor: 'var(--color-panel)' }}>
          <tr>
            <td colSpan={3} className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
              Davr bo'yicha aylanma
            </td>
            <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
              {formatQty(periodIn)}
            </td>
            <td className="border px-3 py-2 text-center font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>
              {formatQty(periodOut)}
            </td>
          </tr>
          <tr>
            <td colSpan={3} className="border px-3 py-2 text-right font-bold" style={{ borderColor: 'var(--color-slate-border)' }}>
              Oxirgi qoldiq
            </td>
            <td colSpan={2} className="border px-3 py-2 text-center font-bold" style={{ borderColor: 'var(--color-slate-border)' }}>
              {formatQty(closingBalance)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
