import type { CashbookTableRow, SalesReportsTotals } from '../types';
import { formatMoney } from '../utils';

type SalesReportsTableProps = {
  dateFrom: string;
  loading: boolean;
  rows: CashbookTableRow[];
  totals: SalesReportsTotals;
};

export function SalesReportsTable({
  dateFrom,
  loading,
  rows,
  totals,
}: SalesReportsTableProps) {
  return (
    <div
      className="overflow-hidden rounded-lg border"
      style={{ borderColor: 'var(--color-slate-border)' }}
    >
      <table className="w-full border-collapse text-sm">
        <thead style={{ backgroundColor: 'var(--color-panel)' }}>
          <tr>
            <th className="border px-3 py-2 text-left align-middle" style={headCol6}>
              T/R
            </th>
            <th className="border px-3 py-2 text-left align-middle" style={headCol32}>
              Amaliyotlar
            </th>
            <th className="border px-3 py-2 text-left align-middle" style={headCol30}>
              Kimdan olingan va kimga berilgan
            </th>
            <th className="border px-3 py-2 text-right align-middle" style={headCol9}>
              Kirim
            </th>
            <th className="border px-3 py-2 text-right align-middle" style={headCol9}>
              Chiqim
            </th>
          </tr>
        </thead>

        <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
          <tr>
            <td colSpan={3} className="border px-3 py-2 text-right font-medium" style={cellStyle}>
              Kun boshi qoldig'i ({dateFrom || '-'})
            </td>
            <td className="border px-3 py-2 text-right" style={cellStyle}>
              {formatMoney(0)}
            </td>
            <td className="border px-3 py-2 text-right" style={cellStyle}>
              -
            </td>
          </tr>

          {rows.map((row, index) => (
            <tr key={row.id}>
              <td className="border px-3 py-2" style={cellStyle}>
                {index + 1}
              </td>
              <td className="border px-3 py-2" style={cellStyle}>
                {row.document}
              </td>
              <td className="border px-3 py-2" style={cellStyle}>
                {row.party}
              </td>
              <td className="border px-3 py-2 text-right" style={cellStyle}>
                {row.amountIn > 0 ? formatMoney(row.amountIn) : '-'}
              </td>
              <td
                className="border px-3 py-2 text-right"
                style={row.amountOut > 0 ? outflowCellStyle : cellStyle}
              >
                {row.amountOut > 0 ? formatMoney(row.amountOut) : '-'}
              </td>
            </tr>
          ))}

          {!loading && rows.length === 0 ? (
            <tr>
              <td colSpan={5} className="border px-3 py-8 text-center" style={cellStyle}>
                Ma'lumot topilmadi
              </td>
            </tr>
          ) : null}
        </tbody>

        <tfoot style={{ backgroundColor: 'var(--color-panel)' }}>
          <tr>
            <td colSpan={3} className="border px-3 py-2 text-right font-semibold" style={cellStyle}>
              Kun natijasi
            </td>
            <td className="border px-3 py-2 text-right font-semibold" style={cellStyle}>
              {formatMoney(totals.totalIn)}
            </td>
            <td
              className="border px-3 py-2 text-right font-semibold"
              style={totals.totalOut > 0 ? outflowCellStyle : cellStyle}
            >
              {formatMoney(totals.totalOut)}
            </td>
          </tr>
          <tr>
            <td colSpan={3} className="border px-3 py-2 text-right font-semibold" style={cellStyle}>
              Kun oxiri qoldig'i
            </td>
            <td className="border px-3 py-2 text-right font-semibold" style={cellStyle}>
              {formatMoney(totals.closingBalance)}
            </td>
            <td className="border px-3 py-2 text-right" style={cellStyle}>
              -
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

const cellStyle = { borderColor: 'var(--color-slate-border)' };
const outflowCellStyle = {
  borderColor: 'var(--color-slate-border)',
  color: '#dc2626',
};
const headCol6 = { borderColor: 'var(--color-slate-border)', width: '6%' };
const headCol32 = { borderColor: 'var(--color-slate-border)', width: '30%' };
const headCol30 = { borderColor: 'var(--color-slate-border)', width: '46%' };
const headCol9 = { borderColor: 'var(--color-slate-border)', width: '9%' };
