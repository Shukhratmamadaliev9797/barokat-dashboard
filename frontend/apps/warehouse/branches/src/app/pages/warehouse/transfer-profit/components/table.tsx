import { useMemo } from 'react';
import type { TransferProfitRow } from '../types';
import { formatMoney, formatQuantity } from '../utils';

type TransferProfitTableProps = {
  rows: TransferProfitRow[];
  loading: boolean;
  branchId: number | 'all' | '';
  onRowClick: (row: TransferProfitRow) => void;
};

export function TransferProfitTable({
  rows,
  loading,
  branchId,
  onRowClick,
}: TransferProfitTableProps) {
  const indexedRows = useMemo(
    () => rows.map((row, index) => ({ row, index: index + 1 })),
    [rows],
  );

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
              style={{ borderColor: 'var(--color-slate-border)' }}
            >
              Mahsulot
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 120 }}
            >
              Miqdor
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 150 }}
            >
              Kirim narxi
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 170 }}
            >
              Kirim summasi
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 190 }}
            >
              Fillialga sotish narxi
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 180 }}
            >
              Sotish summasi
            </th>
            <th
              className="border px-3 py-2 text-right text-base font-semibold"
              style={{ borderColor: 'var(--color-slate-border)', width: 140 }}
            >
              Foyda
            </th>
          </tr>
        </thead>

        <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
          {indexedRows.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="border px-3 py-8 text-center"
                style={{ borderColor: 'var(--color-slate-border)' }}
              >
                {loading
                  ? 'Yuklanmoqda...'
                  : branchId === ''
                    ? 'Fillialni tanlang'
                    : "Ma'lumot topilmadi"}
              </td>
            </tr>
          ) : (
            indexedRows.map(({ row, index }) => (
              <tr
                key={row.id}
                className="cursor-pointer hover:bg-[var(--color-panel)]"
                onClick={() => onRowClick(row)}
              >
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {index}
                </td>
                <td
                  className="border px-3 py-2"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {row.productName}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatQuantity(row.quantity)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.warehouseUnitCost)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.warehouseUnitCost * row.quantity)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.branchUnitPrice)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.branchUnitPrice * row.quantity)}
                </td>
                <td
                  className="border px-3 py-2 text-right"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {formatMoney(row.totalProfit)}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
