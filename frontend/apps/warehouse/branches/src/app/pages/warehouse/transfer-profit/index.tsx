import { useNavigate } from 'react-router-dom';
import { Typography } from '@frontend-nx2/ui';
import {
  TransferProfitFilters,
  TransferProfitHeader,
  TransferProfitTable,
} from './components';
import { useTransferProfitData } from './hooks';

export function TransferProfitPage() {
  const navigate = useNavigate();
  const state = useTransferProfitData();

  return (
    <section className="space-y-4">
      <TransferProfitHeader
        onGoMain={() => navigate('/main-warehouse')}
        onGoReports={() => navigate('/main-warehouse/reports')}
      />

      <TransferProfitFilters
        branchId={state.branchId}
        branches={state.branches}
        dateFrom={state.dateFrom}
        dateTo={state.dateTo}
        onBranchChange={state.setBranchId}
        onDateFromChange={state.setDateFrom}
        onDateToChange={state.setDateTo}
      />

      {state.error ? (
        <Typography variant="caption" tone="warning">
          {state.error}
        </Typography>
      ) : null}

      <TransferProfitTable
        rows={state.rows}
        loading={state.loading}
        branchId={state.branchId}
        onRowClick={(row) => navigate(`/main-warehouse/branches/orders/${row.requestId}`)}
      />
    </section>
  );
}
