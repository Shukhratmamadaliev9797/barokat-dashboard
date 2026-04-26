import { DeleteIcon } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';
import type { IncomingCreateRow } from '../types/incoming-create.types';
import { IncomingCreateProductsInput } from './incoming-create-products-input';
import { IncomingCreateProductsPercentCell } from './incoming-create-products-percent-cell';
import { IncomingCreateProductsPriceStack } from './incoming-create-products-price-stack';

type IncomingCreateProductsRowProps = {
  index: number;
  row: IncomingCreateRow;
  currency: 'USD' | 'UZS';
  rowsCount: number;
  batchPlaceholder: string;
  cellStyle: CSSProperties;
  inputStyle: CSSProperties;
  onOpenBarcodeSearch: (rowId: number) => void;
  onOpenTitleSearch: (rowId: number) => void;
  onPatch: (rowId: number, patch: Partial<IncomingCreateRow>) => void;
  normalizeQuantity: (value: string) => string;
  normalizeMoney: (value: string) => string;
  onDelete: (rowId: number) => void;
};

export function IncomingCreateProductsRow({
  index,
  row,
  currency,
  rowsCount,
  batchPlaceholder,
  cellStyle,
  inputStyle,
  onOpenBarcodeSearch,
  onOpenTitleSearch,
  onPatch,
  normalizeQuantity,
  normalizeMoney,
  onDelete,
}: IncomingCreateProductsRowProps) {
  return (
    <tr>
      <td className="whitespace-nowrap border-b border-r px-1 py-2 text-center" style={cellStyle}>
        {index + 1}
      </td>
      <td className="relative overflow-visible whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsInput
          value={row.barcode}
          readOnly
          onClick={() => onOpenBarcodeSearch(row.id)}
          className="h-8 min-w-[96px] w-full cursor-pointer rounded-none px-2 text-xs outline-none"
          style={{ ...inputStyle, cursor: 'pointer' }}
        />
      </td>
      <td className="relative overflow-visible whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsInput
          value={row.title}
          readOnly
          onClick={() => onOpenTitleSearch(row.id)}
          className="h-8 min-w-[170px] w-full cursor-pointer rounded-none px-2 text-xs outline-none"
          style={{ ...inputStyle, cursor: 'pointer' }}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsInput
          value={row.unit}
          readOnly={Boolean(row.bookVariantId)}
          onChange={(value) => onPatch(row.id, { unit: value })}
          className="h-8 min-w-[72px] w-full rounded-none px-2 text-xs outline-none"
          style={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsInput
          value={row.stock}
          readOnly={Boolean(row.bookVariantId)}
          onChange={(value) => onPatch(row.id, { stock: value })}
          className="h-8 min-w-[64px] w-full rounded-none px-2 text-xs outline-none"
          style={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsInput
          value={row.batch}
          readOnly={Boolean(row.bookVariantId)}
          placeholder={batchPlaceholder}
          onChange={(value) => onPatch(row.id, { batch: value })}
          className="h-8 min-w-[80px] w-full rounded-none px-2 text-xs outline-none"
          style={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsInput
          value={row.quantity}
          inputMode="numeric"
          onChange={(value) => onPatch(row.id, { quantity: normalizeQuantity(value) })}
          className="h-8 min-w-[64px] w-full rounded-none px-2 text-xs outline-none"
          style={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPriceStack
          topValue={row.supplierPrice}
          bottomValue={row.supplierAmount}
          topInputMode={currency === 'USD' ? 'decimal' : 'numeric'}
          onTopChange={(value) => onPatch(row.id, { supplierPrice: normalizeMoney(value) })}
          cellStyle={cellStyle}
          inputStyle={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPriceStack
          topValue={row.extraPerUnit}
          bottomValue={row.extraAmount}
          topInputMode={currency === 'USD' ? 'decimal' : 'numeric'}
          onTopChange={(value) => onPatch(row.id, { extraPerUnit: normalizeMoney(value) })}
          cellStyle={cellStyle}
          inputStyle={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPriceStack
          topValue={row.incomingPrice}
          bottomValue={row.incomingAmount}
          topInputMode={currency === 'USD' ? 'decimal' : 'numeric'}
          onTopChange={(value) =>
            onPatch(row.id, {
              incomingPrice: normalizeMoney(value),
              incomingPriceManual: true,
            })
          }
          cellStyle={cellStyle}
          inputStyle={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPercentCell value={row.wholesalePercent} minWidthClassName="min-w-[92px]" />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPriceStack
          topValue={row.wholesalePrice}
          bottomValue={row.wholesaleAmount}
          topInputMode={currency === 'USD' ? 'decimal' : 'numeric'}
          onTopChange={(value) =>
            onPatch(row.id, {
              wholesalePrice: normalizeMoney(value),
              wholesalePriceManual: true,
            })
          }
          cellStyle={cellStyle}
          inputStyle={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPercentCell value={row.salePercent} />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPriceStack
          topValue={row.salePrice}
          bottomValue={row.saleAmount}
          topInputMode={currency === 'USD' ? 'decimal' : 'numeric'}
          onTopChange={(value) =>
            onPatch(row.id, {
              salePrice: normalizeMoney(value),
              salePriceManual: true,
            })
          }
          cellStyle={cellStyle}
          inputStyle={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPercentCell value={row.retailPercent} />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2" style={cellStyle}>
        <IncomingCreateProductsPriceStack
          topValue={row.retailPrice}
          bottomValue={row.retailAmount}
          topInputMode={currency === 'USD' ? 'decimal' : 'numeric'}
          onTopChange={(value) =>
            onPatch(row.id, {
              retailPrice: normalizeMoney(value),
              retailPriceManual: true,
            })
          }
          cellStyle={cellStyle}
          inputStyle={inputStyle}
        />
      </td>
      <td className="whitespace-nowrap border-b border-r px-1 py-2 text-center" style={cellStyle}>
        <button
          type="button"
          disabled={rowsCount <= 1}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border"
          style={{
            borderColor: 'var(--color-slate-border)',
            color: 'var(--color-danger, #ef4444)',
            opacity: rowsCount <= 1 ? 0.45 : 1,
            cursor: rowsCount <= 1 ? 'not-allowed' : 'pointer',
          }}
          onClick={() => onDelete(row.id)}
        >
          <DeleteIcon size={14} />
        </button>
      </td>
    </tr>
  );
}
