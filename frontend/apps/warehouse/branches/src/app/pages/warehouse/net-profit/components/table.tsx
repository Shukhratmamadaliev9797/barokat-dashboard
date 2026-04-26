import type { NetProfitRow } from '../types';
import { formatDateTime, formatMoney } from '../utils';

type NetProfitTableProps = {
  rows: NetProfitRow[];
  loading: boolean;
};

export function NetProfitTable({ rows, loading }: NetProfitTableProps) {
  return (
    <div
      className="overflow-x-auto rounded-lg border"
      style={{ borderColor: 'var(--color-slate-border)' }}
    >
      <table className="min-w-[1100px] w-full border-collapse text-sm">
        <thead style={{ backgroundColor: 'var(--color-panel)' }}>
          <tr>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 72 }}
            >
              #
            </th>
            <th
              className="border px-3 py-2 text-left text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 180 }}
            >
              Sana
            </th>
            <th
              className="border px-3 py-2 text-left text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)' }}
            >
              Mahsulot
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 110 }}
            >
              Miqdor
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 140 }}
            >
              Tan narx
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 160 }}
            >
              Umumiy
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 140 }}
            >
              Sotish narx
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 170 }}
            >
              Umumiy sotish
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 130 }}
            >
              Foyda
            </th>
          </tr>
        </thead>

        <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={9}
                className="border px-3 py-8 text-center"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                {loading ? 'Yuklanmoqda...' : "Ma'lumot topilmadi"}
              </td>
            </tr>
          ) : (
            rows.map((row, index) => (
              <tr key={row.id} className="hover:bg-[var(--color-panel)]">
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {index + 1}
                </td>
                <td
                  className="border px-3 py-2"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatDateTime(row.date)}
                </td>
                <td
                  className="border px-3 py-2"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {row.product}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {row.quantity}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.supplierPrice)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.quantity * row.supplierPrice)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.salePrice)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.salePrice * row.quantity)}
                </td>
                <td
                  className="border px-3 py-2 text-right font-semibold"
                  style={{
                    borderColor: 'var(--color-slate-border)',
                    color:
                      row.profit >= 0
                        ? 'var(--color-green-primary)'
                        : 'var(--color-red)',
                  }}
                >
                  {formatMoney(row.profit)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
