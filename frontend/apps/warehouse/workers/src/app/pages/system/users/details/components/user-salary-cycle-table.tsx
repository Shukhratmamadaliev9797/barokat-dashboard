import { useMemo } from 'react';
import { useTranslation } from '@frontend-nx2/i18n';
import {
  InfoListTable,
  Typography,
  type InfoListTableColumn,
} from '@frontend-nx2/ui';
import type { EmployeeSalaryCycle } from '../../../services/system-access.api';

type UserSalaryCycleTableProps = {
  rows: EmployeeSalaryCycle[];
  loading: boolean;
  onOpenMonthLedger?: (row: EmployeeSalaryCycle) => void;
};

const MONTH_NAMES_UZ = [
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
] as const;

export function UserSalaryCycleTable({
  rows,
  loading,
  onOpenMonthLedger,
}: UserSalaryCycleTableProps) {
  const { t } = useTranslation();

  const cycleColumns = useMemo<InfoListTableColumn<EmployeeSalaryCycle>[]>(
    () => [
      {
        key: 'period',
        header: t('app.systemUsersDetails.salaryCycleColumns.period'),
        renderCell: (row: EmployeeSalaryCycle) =>
          `${MONTH_NAMES_UZ[Math.min(12, Math.max(1, Number(row.month || 1))) - 1]} ${row.year}`,
      },
      {
        key: 'baseSalary',
        header: t('app.systemUsersDetails.salaryCycleColumns.baseSalary'),
        align: 'right',
        renderCell: (row: EmployeeSalaryCycle) =>
          `${Number(row.baseSalary ?? 0).toLocaleString('ru-RU')} UZS`,
      },
      {
        key: 'advance',
        header: t('app.systemUsersDetails.salaryCycleColumns.advance'),
        align: 'right',
        renderCell: (row: EmployeeSalaryCycle) =>
          `${Number(row.advancePaidTotal ?? 0).toLocaleString('ru-RU')} UZS`,
      },
      {
        key: 'salary',
        header: t('app.systemUsersDetails.salaryCycleColumns.salary'),
        align: 'right',
        renderCell: (row: EmployeeSalaryCycle) =>
          `${Number(row.salaryPaidTotal ?? 0).toLocaleString('ru-RU')} UZS`,
      },
      {
        key: 'remaining',
        header: t('app.systemUsersDetails.salaryCycleColumns.remaining'),
        align: 'right',
        renderCell: (row: EmployeeSalaryCycle) =>
          `${Number(row.remainingAmount ?? 0).toLocaleString('ru-RU')} UZS`,
      },
      {
        key: 'extraPayment',
        header: t('app.systemUsersDetails.salaryCycleColumns.extraPayment'),
        align: 'right',
        renderCell: (row: EmployeeSalaryCycle) => {
          const baseSalary = Number(row.baseSalary ?? 0);
          const paidTotal =
            Number(row.advancePaidTotal ?? 0) + Number(row.salaryPaidTotal ?? 0);
          const extraAmount = Math.max(paidTotal - baseSalary, 0);
          if (extraAmount <= 0) return '';
          return (
            <span style={{ color: '#dc2626', fontWeight: 700 }}>
              {`${extraAmount.toLocaleString('ru-RU')} UZS`}
            </span>
          );
        },
      },
    ],
    [onOpenMonthLedger, t],
  );

  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">
        {t('app.systemUsersDetails.salaryCycle')}
      </Typography>
      <InfoListTable
        columns={cycleColumns}
        rows={rows}
        rowKey={(row: EmployeeSalaryCycle) => row.id}
        isLoading={loading}
        emptyLabel={t('app.systemUsersDetails.salaryCycleEmpty')}
        showCodeColumn={false}
        onRowClick={onOpenMonthLedger}
        rowClassName={onOpenMonthLedger ? 'cursor-pointer hover:bg-black/5' : undefined}
      />
    </div>
  );
}
