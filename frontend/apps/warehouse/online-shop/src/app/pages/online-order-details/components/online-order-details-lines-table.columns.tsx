import type { CSSProperties } from 'react';
import type { InfoListTableColumn } from '@frontend-nx2/ui';
import { Typography } from '@frontend-nx2/ui';
import { formatMoney } from '../../online-orders/utils/online-orders.utils';
import { lineTotalFromEditable } from '../utils/online-order-details.utils';
import type { EditableOrderLine } from '../types/online-order-details.types';
import type { EditableRow, ReadRow } from './online-order-details-lines-table.types';

type BuildEditableColumnsParams = {
  panelStyle: CSSProperties;
  inputStyle: CSSProperties;
  onRemoveEditableRow: (id: number) => void;
  onUpdateEditableRow: (
    id: number,
    field: keyof Omit<EditableOrderLine, 'id'>,
    value: string,
  ) => void;
};

function EditableInput({
  type = 'text',
  value,
  placeholder,
  inputStyle,
  onChange,
}: {
  type?: 'text' | 'number';
  value: string;
  placeholder: string;
  inputStyle: CSSProperties;
  onChange: (value: string) => void;
}) {
  return (
    <input
      type={type}
      min={type === 'number' ? 0 : undefined}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="focus-accent h-9 w-full rounded-md border px-2 text-sm outline-none"
      style={inputStyle}
      placeholder={placeholder}
    />
  );
}

export function buildEditableColumns({
  panelStyle,
  inputStyle,
  onRemoveEditableRow,
  onUpdateEditableRow,
}: BuildEditableColumnsParams): InfoListTableColumn<EditableRow>[] {
  return [
    {
      key: 'index',
      header: 'N',
      renderCell: (row) => (
        <div className="flex items-center gap-2">
          <Typography as="span" variant="label" tone="title">
            {row.rowNumber}
          </Typography>
          <button
            type="button"
            onClick={() => onRemoveEditableRow(row.id)}
            className="rounded border px-2 py-0.5 text-xs"
            style={panelStyle}
            aria-label={`Qator ${row.rowNumber} ni o'chirish`}
          >
            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" aria-hidden="true">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      ),
    },
    {
      key: 'productName',
      header: 'Mahsulot nomi',
      renderCell: (row) => (
        <EditableInput
          value={row.productName}
          placeholder="Mahsulot nomi"
          inputStyle={inputStyle}
          onChange={(value) => onUpdateEditableRow(row.id, 'productName', value)}
        />
      ),
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      renderCell: (row) => (
        <EditableInput
          type="number"
          value={row.quantity}
          placeholder="Miqdor"
          inputStyle={inputStyle}
          onChange={(value) => onUpdateEditableRow(row.id, 'quantity', value)}
        />
      ),
    },
    {
      key: 'price',
      header: 'Narx',
      renderCell: (row) => (
        <EditableInput
          type="number"
          value={row.salePrice}
          placeholder="Narx"
          inputStyle={{ ...inputStyle, textAlign: 'right' }}
          onChange={(value) => onUpdateEditableRow(row.id, 'salePrice', value)}
        />
      ),
    },
    {
      key: 'total',
      header: 'Jami',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatMoney(lineTotalFromEditable(row))}
        </Typography>
      ),
    },
  ];
}

export function buildReadColumns(): InfoListTableColumn<ReadRow>[] {
  return [
    {
      key: 'index',
      header: 'N',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.rowNumber}
        </Typography>
      ),
    },
    {
      key: 'productName',
      header: 'Mahsulot nomi',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.productName}
        </Typography>
      ),
    },
    {
      key: 'quantity',
      header: 'Miqdor',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {row.quantity}
        </Typography>
      ),
    },
    {
      key: 'originalPrice',
      header: 'Original narx',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatMoney(row.originalPrice)}
        </Typography>
      ),
    },
    {
      key: 'discountPrice',
      header: 'Chegirma narxi',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatMoney(row.discountPrice)}
        </Typography>
      ),
    },
    {
      key: 'total',
      header: 'Jami',
      renderCell: (row) => (
        <Typography as="span" variant="label" tone="title">
          {formatMoney(row.total)}
        </Typography>
      ),
    },
  ];
}
