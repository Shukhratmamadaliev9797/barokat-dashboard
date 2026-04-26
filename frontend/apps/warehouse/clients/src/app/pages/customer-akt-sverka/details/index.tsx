import { useNavigate, useParams } from 'react-router-dom';
import {
  BackButton,
  Button,
  ClientSearchModal,
  PageHeader,
  Typography,
  type ClientSearchItem,
} from '@frontend-nx2/ui';
import { clientsApiBase } from '../../../services/clients.api';
import { CustomerAktSverkaFilters } from './components/filters';
import { CustomerAktSverkaLedgerTable } from './components/ledger-table';
import { useCustomerAktSverkaDetailPage } from './hooks/use-customer-akt-sverka-detail-page';
import { buildCustomerAktSverkaPrintHtml } from './print-report';
import { navigateByOperation } from './utils/customer-akt-sverka-detail.utils';

export function CustomerAktSverkaDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const clientId = Number(id ?? 0);
  const apiBase = clientsApiBase();

  const page = useCustomerAktSverkaDetailPage({
    apiBase,
    clientId,
  });

  const handlePrint = () => {
    if (typeof window === 'undefined') return;

    const html = buildCustomerAktSverkaPrintHtml({
      heading: page.heading,
      dateFrom: page.dateFrom,
      dateTo: page.dateTo,
      summary: page.summary,
      transactions: page.orderedTransactions,
    });

    const printWindow = window.open('', '_blank', 'width=1200,height=900');
    if (!printWindow) return;

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();

    const doPrint = () => {
      try {
        printWindow.focus();
        printWindow.print();
      } catch {
        // ignore
      }
    };

    printWindow.onload = doPrint;
    setTimeout(doPrint, 250);
  };

  if (page.loading) {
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
      <PageHeader
        title="Xaridor akt-sverkasi"
        description="Xaridor bo'yicha qarzdorlik va to'lovlar harakati."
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
          { label: 'Akt-sverka', onClick: () => navigate('/clients/customer-akt-sverka') },
          { label: page.heading },
        ]}
        action={
          <div className="flex items-center gap-2">
            <Button
              label="Chop etish"
              size="sm"
              tone="neutralMono"
              icon={
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M7 9V4h10v5M7 14H5a2 2 0 0 1-2-2v-1a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2h-2"
                    stroke="#0ea5e9"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M7 14h10v6H7z"
                    stroke="#22c55e"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
              onClick={handlePrint}
              disabled={!page.clientId || page.loadingReport}
            />
            <BackButton onClick={() => navigate('/clients/customer-akt-sverka')} />
          </div>
        }
      />

      <CustomerAktSverkaFilters
        dateFrom={page.dateFrom}
        dateTo={page.dateTo}
        heading={page.heading}
        onCustomerClick={() => page.setIsClientSearchOpen(true)}
        onDateFromChange={page.setDateFrom}
        onDateToChange={page.setDateTo}
      />

      <CustomerAktSverkaLedgerTable
        heading={page.heading}
        loading={page.loadingReport}
        transactions={page.orderedTransactions}
        summary={page.summary}
        onOperationClick={(item) => navigateByOperation(navigate, item)}
      />

      <ClientSearchModal
        isOpen={page.isClientSearchOpen}
        query={page.clientSearchQuery}
        mode={page.clientSearchMode}
        status={page.clientSearchStatus}
        items={page.clientSearchItems}
        selectedId={page.clientId || null}
        onQueryChange={page.setClientSearchQuery}
        onModeChange={page.setClientSearchMode}
        onClose={() => page.setIsClientSearchOpen(false)}
        onSelect={(item: ClientSearchItem) => {
          page.setIsClientSearchOpen(false);
          if (item.id === page.clientId) return;
          navigate(`/clients/customer-akt-sverka/${item.id}`);
        }}
      />
    </section>
  );
}
