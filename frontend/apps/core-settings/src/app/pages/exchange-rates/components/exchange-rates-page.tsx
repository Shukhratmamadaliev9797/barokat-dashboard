import { useNavigate } from 'react-router-dom';
import { useExchangeRatesPage } from '../hooks';
import { ExchangeRatesFilters } from './exchange-rates-filters';
import { ExchangeRatesHeader } from './exchange-rates-header';
import { ExchangeRatesModal } from './exchange-rates-modal';
import { ExchangeRatesTable } from './exchange-rates-table';

export function ExchangeRatesPage() {
  const navigate = useNavigate();
  const {
    rateInput,
    setRateInput,
    rateQuery,
    setRateQuery,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    loading,
    saving,
    isCreateOpen,
    setIsCreateOpen,
    filteredRows,
    onUpdate,
    onDelete,
    openCreateModal,
    openEditModal,
    resetFilters,
  } = useExchangeRatesPage();

  return (
    <section className="space-y-4">
      <ExchangeRatesHeader
        onOpenCreate={openCreateModal}
        onNavigateHome={() => navigate('/core-settings/exchange-rates')}
      />

      <ExchangeRatesModal
        isOpen={isCreateOpen}
        saving={saving}
        rateInput={rateInput}
        onClose={() => setIsCreateOpen(false)}
        onRateInputChange={setRateInput}
        onSubmit={onUpdate}
      />

      <ExchangeRatesFilters
        rateQuery={rateQuery}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onRateQueryChange={setRateQuery}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
        onReset={resetFilters}
      />

      <ExchangeRatesTable
        rows={filteredRows}
        loading={loading}
        onEdit={openEditModal}
        onDelete={onDelete}
      />
    </section>
  );
}
