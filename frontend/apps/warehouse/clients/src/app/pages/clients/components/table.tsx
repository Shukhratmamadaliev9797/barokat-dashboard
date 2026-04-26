import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import { useMemo } from 'react';
import type { ClientItem } from '../../../services/clients.api';

type ClientsTableProps = {
  rows: ClientItem[];
  loading: boolean;
  onOpen: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  onOpenAktSverka: (id: number) => void;
  onCustomerPayment: (client: ClientItem) => void;
  onCustomerDebt: (client: ClientItem) => void;
};

function formatMoney(value: number) {
  return Number(value || 0).toLocaleString('ru-RU');
}

function formatBalanceWithType(value: number) {
  const numeric = Number(value || 0);
  const typeLabel = numeric < 0 ? 'haqqi' : 'qarzi';
  return `${formatMoney(Math.abs(numeric))} (${typeLabel})`;
}

export function ClientsTable({
  rows,
  loading,
  onOpen,
  onEdit,
  onDelete,
  onOpenAktSverka,
  onCustomerPayment,
  onCustomerDebt,
}: ClientsTableProps) {
  const columns = useMemo<InfoListTableColumn<ClientItem>[]>(
    () => [
      {
        key: 'fullName',
        header: 'Xaridor',
        renderCell: (item: ClientItem) =>
          `${String(item.name ?? '').trim()} ${String(item.surname ?? '').trim()}`.trim() ||
          '-',
      },
      {
        key: 'telephone',
        header: 'Telefon',
        renderCell: (item: ClientItem) => item.telephone || '-',
      },
      {
        key: 'assignedUserName',
        header: 'Biriktirilgan hodim',
        renderCell: (item: ClientItem) => item.assignedUserName || '-',
      },
      {
        key: 'balanceUzs',
        header: "So'm balansi",
        renderCell: (item: ClientItem) =>
          formatBalanceWithType(Number(item.balances?.uzs ?? 0)),
      },
      {
        key: 'balanceUsd',
        header: 'Dollar balansi',
        renderCell: (item: ClientItem) =>
          formatBalanceWithType(Number(item.balances?.usd ?? 0)),
      },
      {
        key: 'balanceCard',
        header: 'Karta balansi',
        renderCell: (item: ClientItem) =>
          formatBalanceWithType(Number(item.balances?.card ?? 0)),
      },
      {
        key: 'actions',
        header: 'Amallar',
        align: 'center',
        renderCell: (item: ClientItem) => (
          <div
            className="flex justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <ThreeDotsDropdown
              triggerAriaLabel={`client-actions-${item.id}`}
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
                  key: 'open',
                  label: "Batafsil ko'rish",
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
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ),
                  onClick: () => onOpen(item.id),
                },
                {
                  key: 'akt',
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
                  key: 'customer-payment',
                  label: "Xaridor to'lovi",
                  icon: <ClientPaymentActionIcon size={14} />,
                  onClick: () => onCustomerPayment(item),
                },
                {
                  key: 'customer-debt',
                  label: 'Yangi qarz',
                  icon: (
                    <ClientDebtActionIcon
                      size={14}
                      className="text-[var(--color-red)]"
                    />
                  ),
                  onClick: () => onCustomerDebt(item),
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
    [onCustomerDebt, onCustomerPayment, onDelete, onEdit, onOpen, onOpenAktSverka],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(item: ClientItem) => item.id}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel="Xaridorlar topilmadi"
      onRowClick={(item: ClientItem) => onOpen(item.id)}
      usePagination
      pageSize={12}
    />
  );
}

function ClientPaymentActionIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" />
      <path d="M2.5 10h19" />
      <circle cx="17.5" cy="14.5" r="1.5" />
    </svg>
  );
}

function ClientDebtActionIcon({
  size = 14,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 12a9 9 0 1 0 3-6.708" />
      <path d="M3 4v4h4" />
      <path d="M13 8v8" />
      <path d="M9 12h8" />
    </svg>
  );
}
