import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { InfoListTable, PageHeader } from '@frontend-nx2/ui';
import type { ClientItem } from '../../services/clients.api';
import { createCustomerAktSverkaColumns } from './components/customer-akt-sverka-columns';
import { CustomerAktSverkaFilters } from './components/customer-akt-sverka-filters';
import { useCustomerAktSverkaPage } from './hooks/use-customer-akt-sverka-page';

export function CustomerAktSverkaPage() {
  const navigate = useNavigate();
  const page = useCustomerAktSverkaPage();

  const columns = useMemo(
    () => createCustomerAktSverkaColumns(page.filteredRows),
    [page.filteredRows],
  );

  return (
    <section className="space-y-4">
      <PageHeader
        title="Xaridor akt-sverkasi"
        description="Xaridorlar bo'yicha akt-sverka hisobotini ko'ring."
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M8 3h8m-8 4h8m-8 4h8m-8 4h5M6 3h.01M6 7h.01M6 11h.01M6 15h.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        breadcrumbItems={[
          { label: 'Xaridorlar', onClick: () => navigate('/clients/clients') },
          { label: 'Akt-sverka' },
        ]}
      />

      <CustomerAktSverkaFilters
        query={page.query}
        onQueryChange={page.setQuery}
      />

      <InfoListTable
        columns={columns}
        rows={page.filteredRows}
        rowKey={(row: ClientItem) => row.id}
        isLoading={page.loading}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Xaridorlar topilmadi"
        onRowClick={(row: ClientItem) =>
          navigate(`/clients/customer-akt-sverka/${row.id}`)
        }
      />
    </section>
  );
}
