import { formatMoney } from '../utils';

type Props = {
  totalItems: number;
};

export function BranchesInventoryTableFooter({ totalItems }: Props) {
  return (
    <tfoot>
      <tr
        style={{
          backgroundColor:
            'color-mix(in srgb, var(--color-panel-strong) 92%, white 8%)',
        }}
      >
        <td
          colSpan={2}
          className="px-4 py-3 text-sm font-semibold"
          style={{
            color: 'var(--color-title)',
            borderTop: '1px solid var(--color-slate-border)',
          }}
        >
          Jami
        </td>
        <td
          className="px-4 py-3 text-right text-sm font-semibold"
          style={{
            color: 'var(--color-title)',
            borderTop: '1px solid var(--color-slate-border)',
          }}
        >
          {formatMoney(totalItems)}
        </td>
        <td
          colSpan={3}
          className="px-4 py-3 text-sm"
          style={{
            color: 'var(--color-text-muted)',
            borderTop: '1px solid var(--color-slate-border)',
          }}
        >
          Faqat ombordan yetkazilgan va hozir qoldiqda mavjud qatorlar ko&apos;rsatiladi
        </td>
      </tr>
    </tfoot>
  );
}
