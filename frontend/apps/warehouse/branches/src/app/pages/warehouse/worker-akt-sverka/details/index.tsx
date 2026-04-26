import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Typography } from '@frontend-nx2/ui';
import {
  WorkerAktSverkaDetailFilters,
  WorkerAktSverkaDetailHeader,
  WorkerAktSverkaLedgerTable,
  WorkerAktSverkaWorkerSearch,
} from './components';
import { useWorkerAktSverkaDetail } from './hooks';

export function WorkerAktSverkaDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const workerId = Number(id ?? 0);
  const state = useWorkerAktSverkaDetail(workerId);
  const [isWorkerSearchOpen, setIsWorkerSearchOpen] = useState(false);

  if (state.loading) {
    return (
      <section>
        <Typography variant="caption" tone="muted">
          Yuklanmoqda...
        </Typography>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <WorkerAktSverkaDetailHeader
        heading={state.heading}
        loading={state.loading}
        onGoMain={() => navigate('/main-warehouse')}
        onGoReports={() => navigate('/main-warehouse/reports')}
        onGoList={() => navigate('/main-warehouse/reports/worker-akt-sverka')}
        onPrint={() => {
          if (typeof window === 'undefined') return;
          window.print();
        }}
      />

      <WorkerAktSverkaDetailFilters
        heading={state.heading}
        dateFrom={state.dateFrom}
        dateTo={state.dateTo}
        onDateFromChange={state.setDateFrom}
        onDateToChange={state.setDateTo}
        onOpenWorkerSearch={() => setIsWorkerSearchOpen(true)}
      />

      {state.error ? (
        <Typography variant="caption" tone="warning">
          {state.error}
        </Typography>
      ) : null}

      <WorkerAktSverkaLedgerTable
        heading={state.heading}
        transactions={state.transactions}
        summary={state.summary}
        onNavigate={(path) => navigate(path)}
      />

      <WorkerAktSverkaWorkerSearch
        isOpen={isWorkerSearchOpen}
        workerOptions={state.workerOptions}
        selectedWorkerId={workerId}
        onClose={() => setIsWorkerSearchOpen(false)}
        onSelectWorker={(selectedId) => {
          if (selectedId === workerId) return;
          navigate(`/main-warehouse/reports/worker-akt-sverka/${selectedId}`);
        }}
      />
    </section>
  );
}
