import type { CashFlowItem } from '../types/cash-flow.types';
import { formatAmount, formatDateTime, paymentMethodLabel } from '../utils/cash-flow.utils';

type Props = {
  rows: CashFlowItem[];
  isLoading: boolean;
  paymentMethod: string;
  flowType: string;
};

type ReportRow = {
  id: string;
  order: number;
  flowType: 'KIRIM' | 'CHIQIM';
  documentDate: string;
  description: string;
  inAmount: string | null;
  outAmount: string | null;
};

export function CashFlowReportTable({
  rows,
  isLoading,
  paymentMethod,
  flowType,
}: Props) {
  const reportRowsRaw: Omit<ReportRow, 'order'>[] = rows.flatMap((document) =>
    (document.lines ?? [])
      .filter((line) => {
        const paymentMatch = paymentMethod ? line.paymentMethod === paymentMethod : true;
        const flowMatch = flowType ? line.flowType === flowType : true;
        return paymentMatch && flowMatch;
      })
      .map((line) => {
        const normalized = Number(line.amountInUzs ?? line.amount ?? 0);
        const amount = Number.isFinite(normalized) ? normalized : 0;

        return {
          id: `${document.id}-${line.id}`,
          flowType: line.flowType,
          documentDate: document.documentDate,
          description:
            [line.action?.trim(), line.note?.trim()]
              .filter(Boolean)
              .join(' - ') || paymentMethodLabel(line.paymentMethod),
          inAmount: line.flowType === 'KIRIM' ? String(amount) : null,
          outAmount: line.flowType === 'CHIQIM' ? String(amount) : null,
        };
      }),
  );

  const reportRows: ReportRow[] = reportRowsRaw.map((row, index) => ({
    ...row,
    order: index + 1,
  }));

  const totalIn = reportRows.reduce((sum, row) => sum + Number(row.inAmount ?? 0), 0);
  const totalOut = reportRows.reduce((sum, row) => sum + Number(row.outAmount ?? 0), 0);

  return (
    <div
      className="overflow-hidden rounded-lg border"
      style={{ borderColor: 'var(--color-slate-border)' }}
    >
      <table className="w-full border-collapse text-sm">
        <thead style={{ backgroundColor: 'var(--color-panel)' }}>
          <tr>
            <th className="border px-3 py-2 text-left" style={headCellStyle}>
              Tartib raqam
            </th>
            <th className="border px-3 py-2 text-left" style={headCellStyle}>
              Turi
            </th>
            <th className="border px-3 py-2 text-left" style={headCellStyle}>
              Asos - Izoh
            </th>
            <th className="border px-3 py-2 text-right" style={headCellStyle}>
              Kirim
            </th>
            <th className="border px-3 py-2 text-right" style={headCellStyle}>
              Chiqim
            </th>
          </tr>
        </thead>

        <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
          {isLoading ? (
            <tr>
              <td colSpan={5} className="border px-3 py-8 text-center" style={bodyCellStyle}>
                Yuklanmoqda...
              </td>
            </tr>
          ) : reportRows.length === 0 ? (
            <tr>
              <td colSpan={5} className="border px-3 py-8 text-center" style={bodyCellStyle}>
                Ma&apos;lumot topilmadi
              </td>
            </tr>
          ) : (
            reportRows.map((row) => (
              <tr key={row.id}>
                <td className="border px-3 py-2 align-top" style={bodyCellStyle}>
                  {row.order}
                </td>
                <td className="border px-3 py-2 align-top" style={bodyCellStyle}>
                  <div className="font-medium">
                    {row.flowType === 'KIRIM' ? 'Kassa kirim' : 'Kassa chiqim'}
                  </div>
                  <div className="text-xs opacity-70">
                    {formatDateTime(row.documentDate)}
                  </div>
                </td>
                <td className="border px-3 py-2 align-top" style={bodyCellStyle}>
                  {row.description}
                </td>
                <td className="border px-3 py-2 text-right align-top" style={bodyCellStyle}>
                  {row.inAmount ? formatAmount(row.inAmount) : <span className="opacity-50">x</span>}
                </td>
                <td
                  className="border px-3 py-2 text-right align-top"
                  style={{ ...bodyCellStyle, color: 'var(--color-red)' }}
                >
                  {row.outAmount ? formatAmount(row.outAmount) : <span className="opacity-50">x</span>}
                </td>
              </tr>
            ))
          )}
        </tbody>

        <tfoot style={{ backgroundColor: 'var(--color-panel)' }}>
          <tr>
            <td colSpan={3} className="border px-3 py-2 text-right font-semibold" style={headCellStyle}>
              Kun natijasi
            </td>
            <td
              className="border px-3 py-2 text-right font-semibold"
              style={{ ...headCellStyle, color: 'var(--color-green)' }}
            >
              {formatAmount(String(totalIn))}
            </td>
            <td
              className="border px-3 py-2 text-right font-semibold"
              style={{ ...headCellStyle, color: 'var(--color-red)' }}
            >
              {formatAmount(String(totalOut))}
            </td>
          </tr>
          <tr>
            <td colSpan={3} className="border px-3 py-2 text-right font-semibold" style={headCellStyle}>
              Kun oxir qoldiq
            </td>
            <td
              className="border px-3 py-2 text-right font-semibold"
              style={{ ...headCellStyle, color: 'var(--color-green)' }}
            >
              {formatAmount(String(Math.max(totalIn - totalOut, 0)))}
            </td>
            <td className="border px-3 py-2 text-right font-semibold" style={headCellStyle}>
              X
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

const headCellStyle = {
  borderColor: 'var(--color-slate-border)',
};

const bodyCellStyle = {
  borderColor: 'var(--color-slate-border)',
  backgroundColor: 'var(--color-panel-strong)',
};
