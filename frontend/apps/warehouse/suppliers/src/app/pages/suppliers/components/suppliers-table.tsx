import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { SupplierItem } from '../services/suppliers.api';
import { formatMoney } from '../utils/suppliers-page.utils';

type SuppliersTableProps = {
  rows: SupplierItem[];
  loading: boolean;
  headers: string[];
  loadingLabel: string;
  emptyLabel: string;
  onOpen: (id: number) => void;
  onEdit: (id: number) => void;
  onOpenAktSverka: (id: number) => void;
  onDelete: (id: number) => void;
};

export function SuppliersTable({
  rows,
  loading,
  headers,
  loadingLabel,
  emptyLabel,
  onOpen,
  onEdit,
  onOpenAktSverka,
  onDelete,
}: SuppliersTableProps) {
  const columns = useMemo<InfoListTableColumn<SupplierItem>[]>(
    () => [
      {
        key: 'name',
        header: headers[0] ?? 'Nomi',
        renderCell: (item) => item.name,
      },
      {
        key: 'phone',
        header: headers[1] ?? 'Telefon',
        renderCell: (item) => item.telephone ?? '-',
      },
      {
        key: 'address',
        header: headers[2] ?? 'Manzil',
        renderCell: (item) => item.address ?? '-',
      },
      {
        key: 'balance-uzs',
        header: headers[3] ?? "So'm balansi",
        renderCell: (item) => formatMoney(item.balances.uzs),
      },
      {
        key: 'balance-usd',
        header: headers[4] ?? 'Dollar balansi',
        renderCell: (item) => formatMoney(item.balances.usd),
      },
      {
        key: 'balance-card',
        header: headers[5] ?? 'Karta balansi',
        renderCell: (item) => formatMoney(item.balances.card),
      },
      {
        key: 'actions',
        header: headers[6] ?? 'Amallar',
        align: 'center',
        renderCell: (item) => (
          <div
            className="flex justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <ThreeDotsDropdown
              triggerAriaLabel={`supplier-actions-${item.id}`}
              triggerClassName="h-8 w-8 rounded-md"
              items={[
                {
                  key: 'edit',
                  label: 'Tahrirlash',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path d="m16.5 3.5 4 4L7 21H3v-4z" />
                    </svg>
                  ),
                  onClick: () => onEdit(item.id),
                },
                {
                  key: 'akt-sverka',
                  label: 'Akt-sverka',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16l4-2 4 2 4-2 4 2V8z" />
                      <path d="M10 9h8M10 13h8M10 17h8" />
                    </svg>
                  ),
                  onClick: () => onOpenAktSverka(item.id),
                },
                {
                  key: 'delete',
                  label: "O'chirish",
                  tone: 'danger',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                    </svg>
                  ),
                  onClick: () => onDelete(item.id),
                },
              ]}
            />
          </div>
        ),
      },
    ],
    [headers, onDelete, onEdit, onOpenAktSverka],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(item) => item.id}
      isLoading={loading}
      loadingLabel={loadingLabel}
      emptyLabel={emptyLabel}
      onRowClick={(item) => onOpen(item.id)}
      usePagination
      pageSize={12}
    />
  );
}
