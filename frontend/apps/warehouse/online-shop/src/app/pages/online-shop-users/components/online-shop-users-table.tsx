import {
  InfoListTable,
  ThreeDotsDropdown,
  type InfoListTableColumn,
  Typography,
} from '@frontend-nx2/ui';
import { useMemo, type CSSProperties } from 'react';
import type { OnlineShopUserRow } from '../types/online-shop-users.types';
import { formatUsersDate } from '../utils/online-shop-users.utils';

export function OnlineShopUsersTable({
  users,
  cardStyle: _cardStyle,
  onRowClick,
  onSetPermanentUser,
}: {
  users: OnlineShopUserRow[];
  cardStyle: CSSProperties;
  onRowClick: (row: OnlineShopUserRow) => void;
  onSetPermanentUser: (row: OnlineShopUserRow) => void;
}) {
  const columns = useMemo<InfoListTableColumn<OnlineShopUserRow>[]>(
    () => [
      {
        key: 'code',
        header: 'Kod',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.code}
          </Typography>
        ),
      },
      {
        key: 'name',
        header: 'Ismi',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.name}
          </Typography>
        ),
      },
      {
        key: 'phone',
        header: 'Telefon raqam',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.phone}
          </Typography>
        ),
      },
      {
        key: 'region',
        header: 'Viloyat',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.region || '-'}
          </Typography>
        ),
      },
      {
        key: 'district',
        header: 'Tuman',
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {row.district || '-'}
          </Typography>
        ),
      },
      {
        key: 'registeredAt',
        header: "Ro'yhatdan o'tgan sana",
        renderCell: (row) => (
          <Typography as="span" variant="label" tone="title">
            {formatUsersDate(row.registeredAt)}
          </Typography>
        ),
      },
      {
        key: 'actions',
        header: 'Amallar',
        renderCell: (row) => (
          <div
            className="flex justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <ThreeDotsDropdown
              triggerAriaLabel={`online-shop-user-actions-${row.id}`}
              triggerClassName="h-8 w-8 rounded-md"
              items={[
                {
                  key: 'set-permanent-user',
                  label: 'Doimiy Foydalanuvchi',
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
                      <path d="M20 7 9 18l-5-5" />
                    </svg>
                  ),
                  onClick: () => onSetPermanentUser(row),
                },
              ]}
            />
          </div>
        ),
      },
    ],
    [onSetPermanentUser],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={users}
      rowKey={(row) => row.id}
      emptyLabel="Filter bo'yicha foydalanuvchilar topilmadi."
      onRowClick={onRowClick}
      usePagination
      pageSize={12}
    />
  );
}
