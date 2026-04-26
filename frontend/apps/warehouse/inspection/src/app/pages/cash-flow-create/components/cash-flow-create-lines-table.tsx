import { Card, DeleteIcon, Typography } from '@frontend-nx2/ui';
import type { CashFlowLine } from '../types/cash-flow-create.types';
import { resolveMoneyCurrency } from '../utils/cash-flow-create.utils';

type Props = {
  rows: CashFlowLine[];
  inputStyle: React.CSSProperties;
  onUpdateRow: (id: number, field: keyof Omit<CashFlowLine, 'id'>, value: string) => void;
  onRemoveRow: (id: number) => void;
};

export function CashFlowCreateLinesTable({
  rows,
  inputStyle,
  onUpdateRow,
  onRemoveRow,
}: Props) {
  return (
    <Card
      className="overflow-hidden p-0"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel-strong)',
        paddingTop: 0,
        paddingBottom: 0,
        gap: 0,
      }}
    >
      <div className="overflow-x-auto">
        <table className="min-w-full table-fixed border-collapse text-sm">
          <colgroup>
            <col style={{ width: '56px' }} />
            <col style={{ width: '220px' }} />
            <col style={{ width: '150px' }} />
            <col style={{ width: '140px' }} />
            <col style={{ width: '180px' }} />
            <col />
            <col style={{ width: '72px' }} />
          </colgroup>
          <thead style={{ backgroundColor: 'var(--color-panel)' }}>
            <tr>
              {['№', 'Asos', "To'lov turi", 'Tur', 'Summasi', 'Izoh', 'Amal'].map((label) => (
                <th
                  key={label}
                  className="border px-4 py-3 text-left"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id}>
                <td className="border px-4 py-3" style={{ borderColor: 'var(--color-slate-border)' }}>
                  <Typography variant="label" tone="title">
                    {index + 1}
                  </Typography>
                </td>
                <td className="border px-4 py-3" style={{ borderColor: 'var(--color-slate-border)' }}>
                  <input
                    type="text"
                    value={row.action}
                    onChange={(event) => onUpdateRow(row.id, 'action', event.target.value)}
                    className="h-8 w-full rounded-none border-0 bg-transparent px-0 text-sm outline-none"
                    style={inputStyle}
                    placeholder="Asos"
                  />
                </td>
                <td className="border px-4 py-3" style={{ borderColor: 'var(--color-slate-border)' }}>
                  <select
                    value={row.paymentType}
                    onChange={(event) => onUpdateRow(row.id, 'paymentType', event.target.value)}
                    className="h-8 w-full appearance-none rounded-none border-0 bg-transparent px-0 text-sm outline-none"
                    style={inputStyle}
                  >
                    <option value="So'm">So'm</option>
                    <option value="Dollar">Dollar</option>
                    <option value="Karta">Karta</option>
                  </select>
                </td>
                <td className="border px-4 py-3" style={{ borderColor: 'var(--color-slate-border)' }}>
                  <select
                    value={row.flowType}
                    onChange={(event) =>
                      onUpdateRow(row.id, 'flowType', event.target.value as 'Kirim' | 'Chiqim')
                    }
                    className="h-8 w-full appearance-none rounded-none border-0 bg-transparent px-0 text-sm outline-none"
                    style={inputStyle}
                  >
                    <option value="Kirim">Kirim</option>
                    <option value="Chiqim">Chiqim</option>
                  </select>
                </td>
                <td className="border px-4 py-3" style={{ borderColor: 'var(--color-slate-border)' }}>
                  <input
                    type="text"
                    inputMode={resolveMoneyCurrency(row.paymentType) === 'USD' ? 'decimal' : 'numeric'}
                    value={row.amount}
                    onChange={(event) => onUpdateRow(row.id, 'amount', event.target.value)}
                    className="h-8 w-full rounded-none border-0 bg-transparent px-0 text-left text-sm outline-none"
                    style={inputStyle}
                    placeholder={resolveMoneyCurrency(row.paymentType) === 'USD' ? '0.00' : '0'}
                  />
                </td>
                <td className="border px-4 py-3" style={{ borderColor: 'var(--color-slate-border)' }}>
                  <input
                    type="text"
                    value={row.note}
                    onChange={(event) => onUpdateRow(row.id, 'note', event.target.value)}
                    className="h-8 w-full rounded-none border-0 bg-transparent px-0 text-sm outline-none"
                    style={inputStyle}
                    placeholder="Izoh"
                  />
                </td>
                <td
                  className="border px-4 py-3 text-center"
                  style={{ borderColor: 'var(--color-slate-border)' }}
                >
                  <button
                    type="button"
                    onClick={() => onRemoveRow(row.id)}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border"
                    style={{
                      borderColor: 'var(--color-slate-border)',
                      color: 'var(--color-danger, #ef4444)',
                    }}
                    aria-label={`Qator ${index + 1} ni o'chirish`}
                  >
                    <DeleteIcon size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
