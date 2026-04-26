import {
  EyeIcon,
  InfoListTable,
  ThreeDotsDropdown,
  UsersIcon,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { SupplierDiscountListItem } from '../services';
import { formatAmountValue, formatDateValue } from '../utils';

type SupplierDiscountsTableProps = {
  rows: SupplierDiscountListItem[];
  onOpen: (id: number) => void;
  onOpenSupplier: (row: SupplierDiscountListItem) => void;
  onOpenActSverka: (row: SupplierDiscountListItem) => void;
  onEdit: (id: number) => void;
  onDelete: (row: SupplierDiscountListItem) => void;
};

export function SupplierDiscountsTable({
  rows,
  onOpen,
  onOpenSupplier,
  onOpenActSverka,
  onEdit,
  onDelete,
}: SupplierDiscountsTableProps) {
  const columns: InfoListTableColumn<SupplierDiscountListItem>[] = [
    {
      key: 'index',
      header: '#',
      width: '72px',
      renderCell: (row) => String(rows.findIndex((item) => item.id === row.id) + 1),
    },
    { key: 'date', header: 'Sana', renderCell: (row) => formatDateValue(row.discountDate) },
    {
      key: 'documentNumber',
      header: 'Hujjat raqami',
      renderCell: (row) => row.documentNumber || row.id,
    },
    { key: 'supplierName', header: "Ta'minotchi", renderCell: (row) => row.supplierName },
    {
      key: 'oldTotal',
      header: 'Avvalgi summa',
      align: 'right',
      renderCell: (row) => formatAmountValue(row.oldTotalAmount),
    },
    {
      key: 'newTotal',
      header: 'Yangi summa',
      align: 'right',
      renderCell: (row) => formatAmountValue(row.newTotalAmount),
    },
    {
      key: 'difference',
      header: 'Chegirma',
      align: 'right',
      renderCell: (row) => formatAmountValue(row.discountAmount),
    },
    {
      key: 'actions',
      header: 'Amallar',
      align: 'center',
      renderCell: (row) => (
        <div className="flex items-center justify-center gap-2" onClick={(event) => event.stopPropagation()}>
          <ThreeDotsDropdown
            triggerAriaLabel={`discount-actions-${row.id}`}
            triggerClassName="h-8 w-8 rounded-md"
            items={[
              {
                key: 'supplier',
                label: "Ta'minotchi",
                icon: <UsersIcon size={14} className="text-[var(--color-green)]" />,
                onClick: () => onOpenSupplier(row),
              },
              {
                key: 'act-sverka',
                label: 'Akt-sverka',
                icon: <EyeIcon size={14} />,
                onClick: () => onOpenActSverka(row),
              },
              {
                key: 'edit',
                label: 'Tahrirlash',
                icon: (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9" />
                    <path d="m16.5 3.5 4 4L7 21H3v-4z" />
                  </svg>
                ),
                onClick: () => onEdit(row.id),
              },
              {
                key: 'delete',
                label: "O'chirish",
                tone: 'danger',
                icon: (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                  </svg>
                ),
                onClick: () => onDelete(row),
              },
            ]}
          />
        </div>
      ),
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      onRowClick={(row) => onOpen(row.id)}
      emptyLabel="Chegirma hujjatlari topilmadi"
    />
  );
}
