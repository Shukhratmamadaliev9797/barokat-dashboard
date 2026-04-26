import { useMemo } from 'react';
import {
  InfoListTable,
  ThreeDotsDropdown,
  Typography,
  formatUzPhoneInput,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { SystemUser } from '../../services/system-access.api';
import { buildSystemUserFullName } from '../utils/system-users.utils';

type SystemUsersTableProps = {
  rows: SystemUser[];
  isLoading: boolean;
  emptyLabel: string;
  onOpenUser: (id: number) => void;
  onEditUser: (id: number) => void;
  onRequestTerminate: (row: SystemUser) => void;
  onRequestDelete: (row: SystemUser) => void;
};

export function SystemUsersTable({
  rows,
  isLoading,
  emptyLabel,
  onOpenUser,
  onEditUser,
  onRequestTerminate,
  onRequestDelete,
}: SystemUsersTableProps) {
  const columns = useMemo<InfoListTableColumn<SystemUser>[]>(
    () => [
      {
        key: 'sana',
        header: 'Sana',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.createdAt
              ? new Date(String(row.createdAt)).toLocaleDateString('uz-UZ')
              : '-'}
          </Typography>
        ),
      },
      {
        key: 'ism',
        header: 'Ism',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {buildSystemUserFullName(row)}
          </Typography>
        ),
      },
      {
        key: 'rol',
        header: 'Rol',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {String(row.role?.name ?? '-')}
          </Typography>
        ),
      },
      {
        key: 'phone',
        header: 'Telefon',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.phoneNumber ? formatUzPhoneInput(String(row.phoneNumber)) : '-'}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        align: 'center',
        renderCell: (row) => (
          <div className="flex items-center justify-center">
            <ThreeDotsDropdown
              triggerAriaLabel="Foydalanuvchi amallari"
              items={[
                {
                  key: 'edit',
                  label: 'Tahrirlash',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
                    </svg>
                  ),
                  onClick: () => onEditUser(row.id),
                },
                {
                  key: 'terminate',
                  label: "Ishdan bo'shatish",
                  tone: 'danger',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M8 12h8" />
                    </svg>
                  ),
                  onClick: () => onRequestTerminate(row),
                },
                {
                  key: 'delete',
                  label: "O'chirish",
                  tone: 'danger',
                  icon: (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-4 w-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 6h18" />
                      <path d="M8 6V4h8v2" />
                      <path d="M19 6l-1 14H6L5 6" />
                      <path d="M10 11v6M14 11v6" />
                    </svg>
                  ),
                  onClick: () => onRequestDelete(row),
                },
              ]}
            />
          </div>
        ),
      },
    ],
    [onEditUser, onOpenUser, onRequestDelete, onRequestTerminate],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      isLoading={isLoading}
      emptyLabel={emptyLabel}
      rowKey={(row) => row.id}
      onRowClick={(row) => onOpenUser(row.id)}
      usePagination
      pageSize={12}
    />
  );
}
