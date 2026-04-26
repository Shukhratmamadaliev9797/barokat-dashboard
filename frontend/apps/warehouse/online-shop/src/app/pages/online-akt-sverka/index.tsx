import { PageHeader } from '@frontend-nx2/ui';
import { useNavigate, useParams } from 'react-router-dom';
import {
  OnlineAktSverkaClientsTable,
  OnlineAktSverkaDetailsFilters,
  OnlineAktSverkaListFilters,
  OnlineAktSverkaTotals,
  OnlineAktSverkaTransactionsTable,
} from './components';
import { useOnlineAktSverkaPage } from './hooks';
import {
  onlineOrdersPanelStrongStyle,
  onlineOrdersPanelStyle,
} from '../online-orders/styles/online-orders.styles';

export function OnlineAktSverkaPage() {
  const navigate = useNavigate();
  const { clientId } = useParams<{ clientId?: string }>();
  const state = useOnlineAktSverkaPage({ clientId });

  return (
    <section className="space-y-4">
      <PageHeader
        title="Onlayn akt-sverkasi"
        description="Onlayn mijozlar bo'yicha hisob-kitob va transaction jurnalini ko'ring."
        breadcrumbItems={[
          { label: 'Hisobotlar', onClick: () => navigate('/main-warehouse/reports') },
          {
            label: "Onlayn akt-sverkasi",
            onClick: () => navigate('/main-warehouse/online-shop/akt-sverka'),
          },
          ...(state.detailsMode
            ? [{ label: state.details?.client.customerName ?? `#${clientId}` }]
            : []),
        ]}
      />

      {state.detailsMode ? (
        <div className="rounded-2xl border p-4" style={onlineOrdersPanelStrongStyle}>
          <OnlineAktSverkaDetailsFilters
            dateFrom={state.dateFrom}
            dateTo={state.dateTo}
            onDateFromChange={state.setDateFrom}
            onDateToChange={state.setDateTo}
            onClear={state.clearDateFilters}
            onBack={() => navigate('/main-warehouse/online-shop/akt-sverka')}
          />

          <OnlineAktSverkaTotals
            debit={state.totals.debit}
            credit={state.totals.credit}
            balance={state.totals.balance}
          />

          <OnlineAktSverkaTransactionsTable
            rows={state.details?.transactions ?? []}
            loading={state.loading}
          />
        </div>
      ) : (
        <div className="rounded-2xl border p-4" style={onlineOrdersPanelStyle}>
          <OnlineAktSverkaListFilters
            search={state.search}
            onSearchChange={state.setSearch}
            onSearch={() => void state.loadClients()}
            onClear={state.resetSearch}
          />

          <OnlineAktSverkaClientsTable
            rows={state.clients}
            loading={state.loading}
            onRowClick={(row) =>
              navigate(`/main-warehouse/online-shop/akt-sverka/${row.id}`)
            }
          />
        </div>
      )}
    </section>
  );
}
