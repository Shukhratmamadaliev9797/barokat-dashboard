import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { OnlineDiscountRow } from '../services/online-discounts.api';

type Props = {
  rows: OnlineDiscountRow[];
  onDelete?: (row: OnlineDiscountRow) => void;
  onRowClick?: (row: OnlineDiscountRow) => void;
  onView?: (row: OnlineDiscountRow) => void;
  onEdit?: (row: OnlineDiscountRow) => void;
  onToggleStatus?: (row: OnlineDiscountRow) => void;
};

function formatType(type: OnlineDiscountRow['discountType']) {
  if (type === 'percent') return 'Foiz (%)';
  if (type === 'fixed_amount') return 'Pul summasi';
  return 'Yangi narx';
}

function formatDate(value?: string | null) {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  const monthNames = [
    'Yanvar',
    'Fevral',
    'Mart',
    'Aprel',
    'May',
    'Iyun',
    'Iyul',
    'Avgust',
    'Sentabr',
    'Oktabr',
    'Noyabr',
    'Dekabr',
  ];
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
}

export function OnlineDiscountsTable({
  rows,
  onDelete,
  onRowClick,
  onView,
  onEdit,
  onToggleStatus,
}: Props) {
  const tableRows = rows.map((row) => ({
    ...row,
    date: formatDate(row.createdAt),
    name: row.name || '-',
    type: formatType(row.discountType),
    value:
      row.discountType === 'percent'
        ? `${row.discountValue}%`
        : row.discountValue.toLocaleString('uz-UZ'),
    startsAt: formatDate(row.startsAt),
    endsAt: formatDate(row.endsAt),
    status: row.isActiveNow ? 'Faol' : 'Nofaol',
  }));

  const columns: InfoListTableColumn<(typeof tableRows)[number]>[] = [
    { key: 'id', header: '#' },
    { key: 'date', header: 'Sana' },
    { key: 'name', header: 'Nomi' },
    { key: 'type', header: 'Turi' },
    { key: 'value', header: 'Qiymat' },
    { key: 'startsAt', header: 'Boshlanish' },
    { key: 'endsAt', header: 'Tugash' },
    { key: 'status', header: 'Holat' },
    {
      key: 'actions',
      header: 'Amallar',
      renderCell: (row) => (
        <ThreeDotsDropdown
          triggerAriaLabel="online-discount-row-actions"
          items={[
            {
              key: 'view',
              label: 'Batafsil',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                </svg>
              ),
              onClick: () => onView?.(row),
            },
            {
              key: 'edit',
              label: 'Tahrirlash',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M12 20h9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              onClick: () => onEdit?.(row),
            },
            {
              key: 'toggle-status',
              label: row.isActiveNow ? 'Nofaol qilish' : 'Faol qilish',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M12 3v9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.4 6.4a8 8 0 1 0 11.2 0"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              onClick: () => onToggleStatus?.(row),
            },
            {
              key: 'delete',
              label: "O'chirish",
              tone: 'danger',
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M3 6h18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 6V4h8v2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19 6l-1 14H6L5 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 11v6M14 11v6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ),
              onClick: () => onDelete?.(row),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <InfoListTable
      columns={columns}
      rows={tableRows}
      rowKey={(row) => row.id}
      isLoading={false}
      loadingLabel="Chegirmalar yuklanmoqda..."
      emptyLabel="Chegirmalar topilmadi"
      pageSize={12}
      onRowClick={onRowClick}
    />
  );
}
