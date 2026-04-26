import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  DateRangePicker,
  FilterContainer,
  FilterField,
  FilterResetButton,
  FilterSelect,
  PageHeader,
  Typography,
} from '@frontend-nx2/ui';
import {
  fetchUser,
  fetchUserActivity,
  type EmployeeActionLogRow,
  type SystemUser,
} from '../../services/system-access.api';
import { UserActivityLogTable } from '../details/components/user-activity-log-table';

function buildFullName(user: SystemUser | null): string {
  if (!user) return 'Hodim';
  const parts = [user.name, user.surname]
    .map((value) => String(value ?? '').trim())
    .filter(Boolean);
  if (parts.length > 0) return parts.join(' ');
  return String(user.username ?? 'Hodim');
}

export function SystemUserLogsPage() {
  const navigate = useNavigate();
  const params = useParams<{ id: string }>();
  const userId = useMemo(() => Number(params.id), [params.id]);
  const [loading, setLoading] = useState(true);
  const [activityLoading, setActivityLoading] = useState(true);
  const [user, setUser] = useState<SystemUser | null>(null);
  const [rows, setRows] = useState<EmployeeActionLogRow[]>([]);
  const [actionFilter, setActionFilter] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const actionOptions = useMemo(
    () => [
      { value: 'all', label: 'Barcha amallar' },
      { value: 'create', label: 'Yaratish' },
      { value: 'read', label: "Ko'rish" },
      { value: 'update', label: 'Tahrirlash' },
      { value: 'delete', label: "O'chirish" },
      { value: 'assign', label: 'Biriktirish' },
      { value: 'remove', label: 'Olib tashlash' },
      { value: 'login', label: 'Kirish' },
      { value: 'logout', label: 'Chiqish' },
    ],
    [],
  );

  useEffect(() => {
    if (!Number.isFinite(userId) || userId <= 0) {
      setLoading(false);
      setActivityLoading(false);
      return;
    }

    let cancelled = false;
    const run = async () => {
      setLoading(true);
      setActivityLoading(true);
      const [userRow, activityPage] = await Promise.all([
        fetchUser(userId),
        fetchUserActivity(userId, {
          limit: 200,
          offset: 0,
          action: actionFilter === 'all' ? undefined : actionFilter,
          from: fromDate || undefined,
          to: toDate || undefined,
        }),
      ]);
      if (cancelled) return;
      setUser(userRow);
      setRows(activityPage.results);
      setLoading(false);
      setActivityLoading(false);
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [actionFilter, fromDate, toDate, userId]);

  const resetFilters = () => {
    setActionFilter('all');
    setFromDate('');
    setToDate('');
  };

  if (loading) {
    return (
      <Typography variant="p" tone="muted">
        Yuklanmoqda...
      </Typography>
    );
  }

  if (!user) {
    return (
      <Typography variant="p" tone="warning">
        Hodim topilmadi
      </Typography>
    );
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="Hodim loglari"
        description={`${buildFullName(user)} bo'yicha amalyotlar tarixi`}
        breadcrumbItems={[
          { label: 'Hodimlar', onClick: () => navigate('/workers') },
          { label: 'Hodimlar', onClick: () => navigate('/workers/users') },
          { label: 'Hodim loglari' },
        ]}
      />

      <FilterContainer>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: '12px',
          }}
        >
          <div style={{ flex: '1 1 240px', minWidth: '220px' }}>
            <FilterField label="Amal">
              <FilterSelect
                value={actionFilter}
                onChange={setActionFilter}
                options={actionOptions}
              />
            </FilterField>
          </div>

          <div style={{ flex: '1 1 360px', minWidth: '320px' }}>
            <DateRangePicker
              from={fromDate}
              to={toDate}
              onFromChange={setFromDate}
              onToChange={setToDate}
              className="min-w-[320px]"
            />
          </div>

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'flex-end' }}>
            <FilterResetButton
              onClick={resetFilters}
              ariaLabel="reset-user-logs-filters"
              title="Filterni tozalash"
            />
          </div>
        </div>
      </FilterContainer>

      <UserActivityLogTable rows={rows} loading={activityLoading} />
    </section>
  );
}
