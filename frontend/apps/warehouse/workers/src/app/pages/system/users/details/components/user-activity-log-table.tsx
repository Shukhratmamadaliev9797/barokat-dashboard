import { useMemo } from 'react';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  InfoListTable,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { EmployeeActionLogRow } from '../../../services/system-access.api';

type UserActivityLogTableProps = {
  rows: EmployeeActionLogRow[];
  loading: boolean;
};

const MODULE_LABELS: Record<string, string> = {
  users: 'Hodimlar',
  roles: 'Rollar',
  permissions: 'Ruxsatlar',
  books: 'Kitoblar',
  categories: 'Kategoriyalar',
  authors: 'Mualliflar',
  publishers: 'Nashriyotlar',
  suppliers: "Ta'minotchilar",
  clients: 'Mijozlar',
  exchange_rates: 'Valyuta kursi',
  exchangeRates: 'Valyuta kursi',
};

const ACTION_LABELS: Record<string, string> = {
  create: 'Yaratish',
  read: "Ko'rish",
  update: 'Tahrirlash',
  delete: "O'chirish",
  assign: 'Biriktirish',
  remove: 'Olib tashlash',
  login: 'Kirish',
  logout: 'Chiqish',
};

function formatDateTime(value?: string | null): string {
  if (!value) return '-';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return '-';
  return parsed.toLocaleString('ru-RU');
}

function toReadableText(value?: string | null): string {
  const raw = String(value ?? '').trim();
  if (!raw) return '-';
  return raw
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\b\w/g, (s) => s.toUpperCase());
}

function formatModule(value?: string | null): string {
  const raw = String(value ?? '').trim();
  if (!raw) return '-';
  return MODULE_LABELS[raw] ?? MODULE_LABELS[raw.toLowerCase()] ?? toReadableText(raw);
}

function formatAction(value?: string | null): string {
  const raw = String(value ?? '').trim();
  if (!raw) return '-';
  return ACTION_LABELS[raw] ?? ACTION_LABELS[raw.toLowerCase()] ?? toReadableText(raw);
}

export function UserActivityLogTable({
  rows,
  loading,
}: UserActivityLogTableProps) {
  const { t } = useTranslation();

  const columns = useMemo<InfoListTableColumn<EmployeeActionLogRow>[]>(
    () => [
      {
        key: 'createdAt',
        header: t('app.systemUsersDetails.activityColumns.createdAt'),
        renderCell: (row) => formatDateTime(row.createdAt),
      },
      {
        key: 'event',
        header: t('app.systemUsersDetails.activityColumns.event'),
        renderCell: (row) =>
          `${formatModule(row.module)} / ${formatAction(row.action)}`,
      },
      {
        key: 'request',
        header: t('app.systemUsersDetails.activityColumns.request'),
        renderCell: (row) => {
          const method = String(row.method ?? '').trim().toUpperCase();
          const path = String(row.path ?? '').trim();
          return [method, path].filter(Boolean).join(' ') || '-';
        },
      },
      {
        key: 'status',
        header: t('app.systemUsersDetails.activityColumns.status'),
        renderCell: (row) => (
          <Typography
            as="span"
            variant="label"
            tone={row.success ? 'title' : 'warning'}
          >
            {row.success
              ? t('app.systemUsersDetails.activityStatus.success')
              : t('app.systemUsersDetails.activityStatus.failed')}
          </Typography>
        ),
      },
    ],
    [t],
  );

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemUsersDetails.activityLogs')}
      </Typography>
      <InfoListTable
        columns={columns}
        rows={rows}
        rowKey={(row) => row.id}
        isLoading={loading}
        emptyLabel={t('app.systemUsersDetails.activityLogsEmpty')}
        showCodeColumn={false}
      />
    </div>
  );
}
