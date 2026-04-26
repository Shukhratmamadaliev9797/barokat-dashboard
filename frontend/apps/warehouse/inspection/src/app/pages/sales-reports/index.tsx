import { useNavigate } from 'react-router-dom';
import { Typography } from '@frontend-nx2/ui';
import { SalesReportsFilters, SalesReportsHeader, SalesReportsTable } from './components';
import { useSalesReportsData } from './hooks';

export function SalesReportsPage() {
  const navigate = useNavigate();
  const state = useSalesReportsData();

  return (
    <section className="space-y-4">
      <SalesReportsHeader
        onGoMainWarehouse={() => navigate('/main-warehouse')}
        onGoReports={() => navigate('/main-warehouse/reports')}
      />

      <SalesReportsFilters
        dateFrom={state.dateFrom}
        dateTo={state.dateTo}
        onDateFromChange={state.setDateFrom}
        onDateToChange={state.setDateTo}
      />

      <SalesReportsTable
        dateFrom={state.dateFrom}
        loading={state.loading}
        rows={state.tableRows}
        totals={state.totals}
      />
      {state.loading ? (
        <Typography variant="caption" tone="muted">
          Yuklanmoqda...
        </Typography>
      ) : null}
      {state.error ? (
        <Typography variant="caption" tone="warning">
          {state.error}
        </Typography>
      ) : null}
    </section>
  );
}
