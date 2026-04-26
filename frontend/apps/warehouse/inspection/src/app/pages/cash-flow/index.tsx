import { EditIcon, IconOutlineButton, PageHeader, useToast } from '@frontend-nx2/ui';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CashFlowDeleteModal } from './components/cash-flow-delete-modal';
import { CashFlowDetailsModal } from './components/cash-flow-details-modal';
import { CashFlowFilters } from './components/cash-flow-filters';
import { CashFlowReportTable } from './components/cash-flow-report-table';
import { CashFlowTable } from './components/cash-flow-table';
import { useCashFlowPage } from './hooks/use-cash-flow-page';

type CashFlowPageProps = {
  mode?: 'inspection' | 'reports';
};

export function CashFlowPage({ mode = 'inspection' }: CashFlowPageProps) {
  const navigate = useNavigate();
  const toast = useToast();
  const currentUser = useSelector((state: any) => state?.auth?.user);
  const controller = useCashFlowPage({ toast });
  const isReportsMode = mode === 'reports';
  const basePath = isReportsMode
    ? '/main-warehouse/reports/cash-flow'
    : '/main-warehouse/inspection/payments/cash-flow';

  const userDisplayName =
    [currentUser?.name, currentUser?.surname]
      .map((item) => String(item ?? '').trim())
      .filter(Boolean)
      .join(' ') || String(currentUser?.username ?? '').trim() || '-';

  return (
    <section className="space-y-4">
      <PageHeader
        title={isReportsMode ? 'Kassa kirim-chiqim hisoboti' : 'Kassa kirim chiqimi'}
        description={
          isReportsMode
            ? "Kassa kirim-chiqim hujjatlari bo'yicha hisobot."
            : "Kassa kirim-chiqim harakatlari ro'yxati."
        }
        breadcrumbItems={[
          { label: isReportsMode ? 'Xisobotlar' : 'Tekshiruv' },
          { label: isReportsMode ? 'Kassa kirim-chiqim hisoboti' : 'Kassa kirim chiqimi' },
        ]}
        action={!isReportsMode ? (
          <IconOutlineButton
            label="Kirim-chiqim qo'shish"
            size="sm"
            icon={<EditIcon size={16} />}
            iconColor="var(--color-cyan-accent)"
            onClick={() => navigate(`${basePath}/new`)}
          />
        ) : undefined}
      />

      <CashFlowFilters
        paymentMethod={controller.paymentMethod}
        flowType={controller.flowType}
        dateFrom={controller.dateFrom}
        dateTo={controller.dateTo}
        usePaymentMethodSwitcher={isReportsMode}
        onPaymentMethodChange={controller.setPaymentMethod}
        onFlowTypeChange={controller.setFlowType}
        onDateRangeChange={(from, to) => {
          controller.setDateFrom(from);
          controller.setDateTo(to);
        }}
        onReset={controller.resetFilters}
      />

      {!isReportsMode ? (
        <CashFlowTable
          rows={controller.rows}
          isLoading={controller.isLoading}
          onRowOpen={controller.setSelected}
          onEdit={(id) => navigate(`${basePath}/${id}/edit`)}
          onDelete={controller.setDeleteTarget}
          showActions
        />
      ) : (
        <CashFlowReportTable
          rows={controller.rows}
          isLoading={controller.isLoading}
          paymentMethod={controller.paymentMethod}
          flowType={controller.flowType}
        />
      )}

      {!isReportsMode ? (
        <CashFlowDetailsModal
          selected={controller.selected}
          userDisplayName={userDisplayName}
          fallbackUsdRate={controller.fallbackUsdRate}
          onClose={() => controller.setSelected(null)}
        />
      ) : null}

      {!isReportsMode ? (
        <CashFlowDeleteModal
          target={controller.deleteTarget}
          isDeleting={controller.isDeleting}
          onClose={() => controller.setDeleteTarget(null)}
          onConfirm={controller.confirmDelete}
        />
      ) : null}
    </section>
  );
}
