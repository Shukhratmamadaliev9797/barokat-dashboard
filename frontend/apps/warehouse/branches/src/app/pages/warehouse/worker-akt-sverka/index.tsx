import { useNavigate } from 'react-router-dom';
import {
  WorkerAktSverkaFilters,
  WorkerAktSverkaHeader,
  WorkerAktSverkaTable,
} from './components';
import { useWorkerAktSverkaData } from './hooks';

export function WorkerAktSverkaPage() {
  const navigate = useNavigate();
  const state = useWorkerAktSverkaData();

  return (
    <section className="space-y-4">
      <WorkerAktSverkaHeader
        onGoMain={() => navigate('/main-warehouse')}
        onGoPage={() => navigate('/main-warehouse/reports/worker-akt-sverka')}
      />

      <WorkerAktSverkaFilters
        query={state.query}
        onQueryChange={state.setQuery}
      />

      <WorkerAktSverkaTable
        rows={state.rows}
        loading={state.loading}
        onRowClick={(row) =>
          navigate(`/main-warehouse/reports/worker-akt-sverka/${row.id}`)
        }
      />
    </section>
  );
}
