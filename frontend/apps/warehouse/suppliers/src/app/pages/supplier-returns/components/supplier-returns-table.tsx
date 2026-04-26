import { InfoListTable, ThreeDotsDropdown, useToast } from '@frontend-nx2/ui';
import type { SupplierReturnRow } from '../types';
import {
  formatSupplierReturnMoney,
  formatSupplierReturnQuantity,
} from '../utils';

type Props = {
  rows: SupplierReturnRow[];
  isLoading: boolean;
  suppliersPath: string;
  returnsPath: string;
  onOpenPath: (path: string) => void;
  onDelete: (id: number) => void;
};

export function SupplierReturnsTable({
  rows,
  isLoading,
  suppliersPath,
  returnsPath,
  onOpenPath,
  onDelete,
}: Props) {
  const toast = useToast();
  return (
    <InfoListTable
      isLoading={isLoading}
      loadingLabel="Yuklanmoqda..."
      rows={rows}
      rowKey={(row) => row.id}
      onRowClick={(row) => onOpenPath(`${returnsPath}/${row.id}`)}
      emptyLabel="Qaytarish hujjatlari topilmadi"
      columns={[
        { key: 'date', header: 'Sana', renderCell: (row) => row.date },
        {
          key: 'documentNumber',
          header: 'Hujjat raqami',
          width: '180px',
          renderCell: (row) => String(row.docNo ?? '').trim() || `#${row.id}`,
        },
        { key: 'supplier', header: "Ta'minotchi", renderCell: (row) => row.supplier },
        { key: 'payment', header: "To'lov turi", renderCell: (row) => row.paymentType },
        {
          key: 'quantity',
          header: 'Miqdor',
          align: 'right',
          renderCell: (row) => formatSupplierReturnQuantity(row.quantity),
        },
        {
          key: 'total',
          header: 'Umumiy summa',
          align: 'right',
          renderCell: (row) => `${formatSupplierReturnMoney(row.total)} so'm`,
        },
        {
          key: 'actions',
          header: 'Amallar',
          align: 'right',
          renderCell: (row) => (
            <div onClick={(event) => event.stopPropagation()}>
              <ThreeDotsDropdown
                triggerAriaLabel={`supplier-return-actions-${row.id}`}
                triggerClassName="h-8 w-8 rounded-md"
                items={[
                  {
                    key: 'supplier',
                    label: "Ta'minotchi",
                    icon: supplierIcon,
                    onClick: () => {
                      onOpenPath(`${suppliersPath}/${row.supplierId}`);
                    },
                  },
                  {
                    key: 'akt-sverka',
                    label: 'Akt-sverka',
                    icon: aktSverkaIcon,
                    onClick: () => {
                      onOpenPath(`${suppliersPath}/akt-sverka/${row.supplierId}`);
                    },
                  },
                  {
                    key: 'edit',
                    label: 'Tahrirlash',
                    icon: editIcon,
                    onClick: () => {
                      toast.info('Tahrirlash oynasi ochildi');
                      onOpenPath(`${returnsPath}/${row.id}/edit`);
                    },
                  },
                  {
                    key: 'delete',
                    label: "O'chirish",
                    icon: deleteIcon,
                    tone: 'danger',
                    onClick: () => onDelete(row.id),
                  },
                ]}
              />
            </div>
          ),
        },
      ]}
    />
  );
}

const editIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d="M4 20h4l10-10-4-4L4 16v4Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m12 6 4 4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const deleteIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const supplierIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="9"
      cy="7"
      r="3"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M22 20v-2a4 4 0 0 0-3-3.87"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 3.13a4 4 0 0 1 0 7.75"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const aktSverkaIcon = (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path
      d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 2v6h6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M8 13h8M8 17h8M8 9h2"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
