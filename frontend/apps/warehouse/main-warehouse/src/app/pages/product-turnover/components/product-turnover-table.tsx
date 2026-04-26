import type {
  ProductTurnoverRow,
  ProductTurnoverTotals,
} from '../../product-akt-sverka/services/product-akt-sverka.api';
import { formatMoney, formatQty } from '../utils/product-turnover.utils';

type Props = {
  rows: ProductTurnoverRow[];
  totals: ProductTurnoverTotals;
  loading: boolean;
  onOpenRow: (bookVariantId: number) => void;
};

function ProductTurnoverTableHead() {
  return (
    <thead style={{ backgroundColor: 'var(--color-panel)' }}>
      <tr>
        <th rowSpan={2} className="border px-3 py-2 text-left" style={{ borderColor: 'var(--color-slate-border)', width: '56px' }}>#</th>
        <th rowSpan={2} className="border px-3 py-2 text-left" style={{ borderColor: 'var(--color-slate-border)', width: '340px' }}>Mahsulot</th>
        <th rowSpan={2} className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '140px' }}>Narx</th>
        <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>Boshlang'ich qoldiq</th>
        <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>Kirim</th>
        <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>Chiqim</th>
        <th colSpan={2} className="border px-3 py-2 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>Yakuniy qoldiq</th>
      </tr>
      <tr>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '120px' }}>Miqdor</th>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '150px' }}>Summa</th>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '120px' }}>Miqdor</th>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '150px' }}>Summa</th>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '120px' }}>Miqdor</th>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '150px' }}>Summa</th>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '120px' }}>Miqdor</th>
        <th className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)', width: '150px' }}>Summa</th>
      </tr>
    </thead>
  );
}

function ProductTurnoverTotalsRow({ totals }: { totals: ProductTurnoverTotals }) {
  return (
    <tr style={{ backgroundColor: 'var(--color-panel)' }}>
      <td className="border px-3 py-2 font-semibold text-left" style={{ borderColor: 'var(--color-slate-border)' }}>Jami</td>
      <td className="border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }} />
      <td className="border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }} />
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(totals.openingQty)}</td>
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(totals.openingSum)}</td>
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(totals.inQty)}</td>
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(totals.inSum)}</td>
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(totals.outQty)}</td>
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(totals.outSum)}</td>
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(totals.closingQty)}</td>
      <td className="border px-3 py-2 text-right font-semibold" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(totals.closingSum)}</td>
    </tr>
  );
}

function ProductTurnoverBodyRows({
  rows,
  onOpenRow,
}: {
  rows: ProductTurnoverRow[];
  onOpenRow: (bookVariantId: number) => void;
}) {
  return (
    <>
      {rows.map((row, index) => (
        <tr
          key={row.bookVariantId}
          className="cursor-pointer hover:bg-[var(--color-panel)]"
          onClick={() => onOpenRow(row.bookVariantId)}
        >
          <td className="border px-3 py-2 text-left" style={{ borderColor: 'var(--color-slate-border)' }}>{index + 1}</td>
          <td className="border px-3 py-2" style={{ borderColor: 'var(--color-slate-border)' }}>{row.title}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(row.unitPrice)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(row.openingQty)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(row.openingSum)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(row.inQty)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(row.inSum)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(row.outQty)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(row.outSum)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatQty(row.closingQty)}</td>
          <td className="border px-3 py-2 text-right" style={{ borderColor: 'var(--color-slate-border)' }}>{formatMoney(row.closingSum)}</td>
        </tr>
      ))}
    </>
  );
}

export function ProductTurnoverTable({ rows, totals, loading, onOpenRow }: Props) {
  return (
    <div className="overflow-x-auto rounded-lg border" style={{ borderColor: 'var(--color-slate-border)' }}>
      <table className="min-w-[1280px] w-full border-collapse text-sm">
        <ProductTurnoverTableHead />
        <tbody style={{ backgroundColor: 'var(--color-panel-strong)' }}>
          <ProductTurnoverTotalsRow totals={totals} />
          {loading ? (
            <tr>
              <td colSpan={11} className="border px-3 py-8 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                Yuklanmoqda...
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td colSpan={11} className="border px-3 py-8 text-center" style={{ borderColor: 'var(--color-slate-border)' }}>
                Ma'lumot topilmadi
              </td>
            </tr>
          ) : (
            <ProductTurnoverBodyRows rows={rows} onOpenRow={onOpenRow} />
          )}
        </tbody>
      </table>
    </div>
  );
}
