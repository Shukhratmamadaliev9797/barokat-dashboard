import { IconOutlineButton, Typography } from '@frontend-nx2/ui';
import type { ReactNode } from 'react';
import type { IncomingCreateRow } from '../types/incoming-create.types';
import { IncomingCreateProductsRow } from './incoming-create-products-row';

type IncomingCreateProductsTableProps = {
  rows: IncomingCreateRow[];
  currency: 'USD' | 'UZS';
  showRequiredError: boolean;
  createdAtValue: string;
  totalQuantity: number;
  supplierTotal: number;
  incomingTotal: number;
  paymentTotal: number;
  debtTotal: number;
  requiredAsterisk: ReactNode;
  formatAmountLabel: (value: number, currency: 'USD' | 'UZS') => string;
  onAddRow: () => void;
  onDeleteRow: (rowId: number) => void;
  onPatchRow: (rowId: number, patch: Partial<IncomingCreateRow>) => void;
  onOpenProductSearch: (rowId: number, field: 'barcode' | 'title') => void;
  normalizeQuantity: (value: string) => string;
  normalizeMoney: (value: string) => string;
  makeBatchPlaceholder: (rowId: number) => string;
};

const HEADERS = [
  '#',
  'Shtrix kodi',
  'Mahsulot',
  "O'l. bir",
  'Qoldiq',
  'Seriya',
  'Miqd.',
  "Ta'minotchi narxi",
  'Xarajat',
  'Kirim narxi',
  'Ulgurji %',
  'Ulgurji narxi',
  '3 narx %',
  '3 narx',
  'Chakana %',
  'Chakana narxi',
  '',
];

export function IncomingCreateProductsTable({
  rows,
  currency,
  showRequiredError,
  createdAtValue,
  totalQuantity,
  supplierTotal,
  incomingTotal,
  paymentTotal,
  debtTotal,
  requiredAsterisk,
  formatAmountLabel,
  onAddRow,
  onDeleteRow,
  onPatchRow,
  onOpenProductSearch,
  normalizeQuantity,
  normalizeMoney,
  makeBatchPlaceholder,
}: IncomingCreateProductsTableProps) {
  const cellStyle = { borderColor: 'var(--color-slate-border)' };
  const inputStyle = {
    border: 'none',
    backgroundColor: 'transparent',
    color: 'var(--color-title)',
  };

  return (
    <>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <Typography variant="label" tone="white">
          {"Mahsulotlar ro'yxati"}
          {requiredAsterisk}
        </Typography>
        <IconOutlineButton
          type="button"
          label="Qator qo'shish"
          size="sm"
          icon={<AddLineIcon size={16} />}
          iconColor="var(--color-cyan-accent)"
          onClick={onAddRow}
        />
      </div>

      <div
        className="incoming-create-products-scroll relative z-20 w-full overflow-x-auto overflow-hidden rounded-lg border [&::-webkit-scrollbar]:hidden"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          borderColor: showRequiredError
            ? 'var(--color-danger, #ef4444)'
            : 'var(--color-slate-border)',
          backgroundColor: 'var(--color-panel-strong)',
        }}
      >
        <table className="min-w-[1450px] table-fixed border-collapse text-sm">
          <thead style={{ backgroundColor: 'var(--color-background)' }}>
            <tr>
              {HEADERS.map((header) => (
                <th
                  key={header || 'actions'}
                  className="whitespace-nowrap border-b border-r px-3 py-2 text-left text-xs font-semibold"
                  style={{ borderColor: 'var(--color-slate-border)', color: 'var(--color-title)' }}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="[&>tr>td]:align-top">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={17} className="border-b border-r px-3 py-5 text-center" style={cellStyle}>
                  <Typography as="span" variant="label" tone="warning">
                    {"Ma'lumot kiritish uchun qator qo'shing"}
                  </Typography>
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <IncomingCreateProductsRow
                  key={row.id}
                  index={index}
                  row={row}
                  currency={currency}
                  rowsCount={rows.length}
                  batchPlaceholder={makeBatchPlaceholder(row.id)}
                  cellStyle={cellStyle}
                  inputStyle={inputStyle}
                  onOpenBarcodeSearch={(rowId) => onOpenProductSearch(rowId, 'barcode')}
                  onOpenTitleSearch={(rowId) => onOpenProductSearch(rowId, 'title')}
                  onPatch={onPatchRow}
                  normalizeQuantity={normalizeQuantity}
                  normalizeMoney={normalizeMoney}
                  onDelete={onDeleteRow}
                />
              ))
            )}
          </tbody>

          <tfoot>
            <tr style={{ borderTop: '1px solid var(--color-slate-border)', backgroundColor: 'var(--color-background)' }}>
              <td colSpan={13} className="border-r px-4 py-3" style={cellStyle}>
                <div className="flex flex-wrap gap-4">
                  <Typography as="span" variant="caption" tone="muted">{'Jami soni'} </Typography>
                  <Typography as="span" variant="label" tone="white">{Math.round(totalQuantity)}</Typography>
                  <Typography as="span" variant="caption" tone="muted">{"Ta'minotchi summasi"} </Typography>
                  <Typography as="span" variant="label" tone="white">{formatAmountLabel(supplierTotal, currency)}</Typography>
                  <Typography as="span" variant="caption" tone="muted">{'Kirim summasi'} </Typography>
                  <Typography as="span" variant="label" tone="white">{formatAmountLabel(incomingTotal, currency)}</Typography>
                  <Typography as="span" variant="caption" tone="muted">{"To'lov summasi"} </Typography>
                  <Typography as="span" variant="label" tone="white">{formatAmountLabel(paymentTotal, currency)}</Typography>
                  <Typography as="span" variant="caption" tone="muted">{'Qoladigan qarz'} </Typography>
                  <Typography as="span" variant="label" tone="white">{formatAmountLabel(debtTotal, currency)}</Typography>
                </div>
              </td>
              <td colSpan={4} className="border-r px-4 py-3 text-right" style={cellStyle}>
                <Typography as="span" variant="label" tone="title">
                  {'Tayyor'}
                </Typography>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  );
}

function AddLineIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
      <path d="M4 4h16v16H4z" />
    </svg>
  );
}
