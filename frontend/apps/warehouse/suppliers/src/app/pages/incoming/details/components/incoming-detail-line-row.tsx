import { formatAmountByCurrency, formatPercentFromString, formatRoundedPercent } from '../utils';
import type { ReceiptLine } from '../types';

type IncomingDetailLineRowProps = {
  index: number;
  line: ReceiptLine;
  currency: 'UZS' | 'USD';
  productName: string;
  meta: { barcode: string; unit: string; stock: string } | undefined;
};

function AmountStack({
  top,
  bottom,
  currency,
}: {
  top: number;
  bottom: number;
  currency: 'UZS' | 'USD';
}) {
  return (
    <div className="flex min-w-[92px] flex-col gap-0 py-0">
      <div className="h-8 px-2 py-2 text-xs">
        {formatAmountByCurrency(top, currency)}
      </div>
      <div
        className="h-8 border-t px-2 py-2 text-xs"
        style={{ borderTop: '1px solid var(--color-slate-border)' }}
      >
        {formatAmountByCurrency(bottom, currency)}
      </div>
    </div>
  );
}

function PercentCell({ value }: { value: string }) {
  return (
    <td className="whitespace-nowrap border-b border-r px-2 py-2 text-center">
      <span style={{ color: 'var(--color-success, #22c55e)' }}>{value}</span>
    </td>
  );
}

export function IncomingDetailLineRow({
  index,
  line,
  currency,
  productName,
  meta,
}: IncomingDetailLineRowProps) {
  const qty = Math.max(0, Number(line.quantity ?? 0));
  const supplierPrice = Number(line.supplierPrice ?? 0);
  const extraPerUnit = Number((line as ReceiptLine & { extraCostPerUnit?: string }).extraCostPerUnit ?? 0);
  const incomingPrice = Number(line.incomingPrice ?? 0);
  const wholesalePrice = Number(line.wholesalePrice ?? 0);
  const salePrice = Number(line.salePrice ?? 0);
  const retailPrice = Number(line.retailPrice ?? 0);
  const wholesalePercent = String((line as ReceiptLine & { wholesalePercent?: string }).wholesalePercent ?? '');
  const salePercent =
    incomingPrice > 0 ? formatRoundedPercent(((salePrice - incomingPrice) / incomingPrice) * 100) : '-';
  const retailPercent =
    incomingPrice > 0 ? formatRoundedPercent(((retailPrice - incomingPrice) / incomingPrice) * 100) : '-';

  return (
    <tr className="[&>td]:[border-color:var(--color-slate-border)]">
      <td className="whitespace-nowrap border-b border-r px-2 py-2 text-center">
        {index + 1}
      </td>
      <td className="whitespace-nowrap border-b border-r px-2 py-2">{meta?.barcode ?? '-'}</td>
      <td className="whitespace-nowrap border-b border-r px-2 py-2">{productName}</td>
      <td className="whitespace-nowrap border-b border-r px-2 py-2">{meta?.unit ?? 'dona'}</td>
      <td className="whitespace-nowrap border-b border-r px-2 py-2">{meta?.stock ?? '-'}</td>
      <td className="whitespace-nowrap border-b border-r px-2 py-2">{line.lotNumber ?? '-'}</td>
      <td className="whitespace-nowrap border-b border-r px-2 py-2">{qty}</td>
      <td className="whitespace-nowrap border-b border-r px-2 py-0">
        <AmountStack top={supplierPrice} bottom={supplierPrice * qty} currency={currency} />
      </td>
      <td className="whitespace-nowrap border-b border-r px-2 py-0">
        <AmountStack top={extraPerUnit} bottom={extraPerUnit * qty} currency={currency} />
      </td>
      <td className="whitespace-nowrap border-b border-r px-2 py-0">
        <AmountStack top={incomingPrice} bottom={incomingPrice * qty} currency={currency} />
      </td>
      <PercentCell value={wholesalePercent ? formatPercentFromString(wholesalePercent) : '-'} />
      <td className="whitespace-nowrap border-b border-r px-2 py-0">
        <AmountStack top={wholesalePrice} bottom={wholesalePrice * qty} currency={currency} />
      </td>
      <PercentCell value={salePercent} />
      <td className="whitespace-nowrap border-b border-r px-2 py-0">
        <AmountStack top={salePrice} bottom={salePrice * qty} currency={currency} />
      </td>
      <PercentCell value={retailPercent} />
      <td className="whitespace-nowrap border-b border-r px-2 py-0">
        <AmountStack top={retailPrice} bottom={retailPrice * qty} currency={currency} />
      </td>
    </tr>
  );
}

