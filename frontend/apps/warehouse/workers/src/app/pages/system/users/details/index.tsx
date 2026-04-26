import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from '@frontend-nx2/i18n';
import { IconOutlineButton, Typography } from '@frontend-nx2/ui';
import {
  UserDetailsPageHeader,
  UserPermissionsSection,
  UserPersonalInfoSection,
  UserSalaryCycleTable,
  UserWorkInfoSection,
} from './components';
import { useUserDetailsData } from './hooks';

export function SystemUserDetailsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const userId = useMemo(() => Number(params.id), [params.id]);

  const {
    user,
    loading,
    cycleLoading,
    error,
    cycles,
    fullName,
    permissionGroups,
    selectedItemKeys,
  } = useUserDetailsData(Number.isFinite(userId) && userId > 0 ? userId : null);

  if (loading) {
    return (
      <Typography variant="p" tone="muted">
        {t('app.systemUsersDetails.loading')}
      </Typography>
    );
  }

  if (error || !user) {
    return (
      <Typography variant="p" tone="warning">
        {error || t('app.systemUsersDetails.notFound')}
      </Typography>
    );
  }

  return (
    <section className="space-y-4">
      <UserDetailsPageHeader
        onBack={() => navigate('/workers/users')}
        onOpenWorkers={() => navigate('/workers')}
        onOpenUsers={() => navigate('/workers/users')}
      />
      <div className="flex justify-end">
        <IconOutlineButton
          label="Logs"
          size="sm"
          icon={<LogsIcon size={16} />}
          onClick={() => navigate(`/workers/users/${user.id}/logs`)}
        />
      </div>

      <UserPersonalInfoSection user={user} fullName={fullName} />
      <UserWorkInfoSection user={user} />
      <UserSalaryCycleTable
        rows={cycles}
        loading={cycleLoading}
        onOpenMonthLedger={(cycle) => {
          const year = Number(cycle.year);
          const month = Number(cycle.month);
          if (!Number.isInteger(year) || !Number.isInteger(month)) return;
          const monthStart = `${year}-${String(month).padStart(2, '0')}-01`;
          const monthEndDate = new Date(Date.UTC(year, month, 0));
          const monthEnd = `${year}-${String(month).padStart(2, '0')}-${String(monthEndDate.getUTCDate()).padStart(2, '0')}`;
          navigate(
            `/main-warehouse/reports/worker-akt-sverka/${user.id}?dateFrom=${monthStart}&dateTo=${monthEnd}`,
          );
        }}
      />

      <UserPermissionsSection
        permissionGroups={permissionGroups}
        selectedItemKeys={selectedItemKeys}
      />
    </section>
  );
}

function LogsIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16v16H4z" />
      <path d="M8 8h8" />
      <path d="M8 12h8" />
      <path d="M8 16h5" />
    </svg>
  );
}
