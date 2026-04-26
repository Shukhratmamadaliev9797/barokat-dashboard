import { Typography } from '@frontend-nx2/ui';
import type { ReceiptDetail } from '../types';
import { INCOMING_DETAIL_LINE_HEADERS } from './incoming-detail-lines-table.constants';
import { IncomingDetailLineRow } from './incoming-detail-line-row';

type IncomingDetailLinesTableProps = {
  detail: ReceiptDetail;
  productNameByVariantId: Record<number, string>;
  variantMetaByVariantId: Record<
    number,
    { barcode: string; unit: string; stock: string }
  >;
};

function HeaderRow() {
  return (
    <tr>
      {INCOMING_DETAIL_LINE_HEADERS.map((header) => (
        <th
          key={header}
          className="whitespace-nowrap border-b border-r px-3 py-2 text-left text-xs font-semibold"
          style={{
            borderColor: 'var(--color-slate-border)',
            color: 'var(--color-title)',
          }}
        >
          {header}
        </th>
      ))}
    </tr>
  );
}

function EmptyLinesRow() {
  return (
    <tr>
      <td
        colSpan={16}
        className="border-b border-r px-3 py-5 text-center"
        style={{ borderColor: 'var(--color-slate-border)' }}
      >
        <Typography as="span" variant="label" tone="warning">
          Mahsulotlar topilmadi
        </Typography>
      </td>
    </tr>
  );
}

export function IncomingDetailLinesTable({
  detail,
  productNameByVariantId,
  variantMetaByVariantId,
}: IncomingDetailLinesTableProps) {
  return (
    <div className="space-y-1 pt-2">
      <Typography variant="label" tone="white">
        Mahsulotlar ro'yxati
      </Typography>
      <div
        className="relative z-20 w-full overflow-x-auto overflow-hidden rounded-lg border [&::-webkit-scrollbar]:hidden"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          borderColor: 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <table className="w-max min-w-full table-auto border-collapse text-sm incoming-create-products-grid">
          <thead style={{ backgroundColor: 'var(--color-background)' }}>
            <HeaderRow />
          </thead>
          <tbody className="[&>tr>td]:align-top [&_td]:[border-color:var(--color-slate-border)]">
            {detail.lines.length === 0 ? (
              <EmptyLinesRow />
            ) : (
              detail.lines.map((line, index) => (
                <IncomingDetailLineRow
                  key={line.id}
                  index={index}
                  line={line}
                  currency={detail.purchaseCurrency}
                  productName={productNameByVariantId[line.bookVariantId] ?? '-'}
                  meta={variantMetaByVariantId[line.bookVariantId]}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

