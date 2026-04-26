import { useNavigate } from 'react-router-dom';
import { Typography } from '@frontend-nx2/ui';
import { NetProfitFilters, NetProfitHeader, NetProfitTable } from './components';
import { useNetProfitData } from './hooks';

export function NetProfitPage() {
  const navigate = useNavigate();
  const state = useNetProfitData();

  return (
    <section className="space-y-4">
      <NetProfitHeader
        onGoMain={() => navigate('/main-warehouse')}
        onGoReports={() => navigate('/main-warehouse/reports')}
      />

      <NetProfitFilters
        dateFrom={state.dateFrom}
        dateTo={state.dateTo}
        productQ={state.productQ}
        customerQ={state.customerQ}
        onDateFromChange={state.setDateFrom}
        onDateToChange={state.setDateTo}
        onProductQChange={state.setProductQ}
        onCustomerQChange={state.setCustomerQ}
      />

      <NetProfitTable rows={state.rows} loading={state.loading} />

      {state.error ? (
        <Typography variant="caption" tone="warning">
          {state.error}
        </Typography>
      ) : null}
    </section>
  );
}
