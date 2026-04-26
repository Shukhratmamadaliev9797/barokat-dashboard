import { useMemo } from 'react';
import { useTranslation } from '@frontend-nx2/i18n';
import { InfoListTable, Typography, type InfoListTableColumn } from '@frontend-nx2/ui';
import type { SystemUser } from '../../../services/system-access.api';

type RoleAssignedUsersTableProps = {
  users: SystemUser[];
};

export function RoleAssignedUsersTable({ users }: RoleAssignedUsersTableProps) {
  const { t } = useTranslation();
  const userColumns = useMemo<InfoListTableColumn<SystemUser>[]>(
    () => [
      {
        key: 'name',
        header: "F.I.Sh.",
        renderCell: (user: SystemUser) => {
          const fullName =
            [user.name, user.surname].filter(Boolean).join(' ').trim() ||
            user.username ||
            '-';
          return (
            <Typography as="span" variant="label" tone="title">
              {fullName}
            </Typography>
          );
        },
      },
      {
        key: 'phone',
        header: 'Telefon',
        renderCell: (user: SystemUser) => (
          <Typography as="span" variant="label" tone="title">
            {user.phoneNumber || '-'}
          </Typography>
        ),
      },
      {
        key: 'createdAt',
        header: 'Yaratilgan sana',
        renderCell: (user: SystemUser) => (
          <Typography as="span" variant="label" tone="title">
            {user.createdAt
              ? new Date(String(user.createdAt)).toLocaleDateString('uz-UZ')
              : '-'}
          </Typography>
        ),
      },
    ],
    [],
  );

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemRoles.usersCount')}
      </Typography>
      <InfoListTable
        columns={userColumns}
        rows={users}
        rowKey={(user: SystemUser) => user.id}
        emptyLabel="Bu rolga bog'langan hodimlar topilmadi."
        usePagination={false}
      />
    </div>
  );
}
