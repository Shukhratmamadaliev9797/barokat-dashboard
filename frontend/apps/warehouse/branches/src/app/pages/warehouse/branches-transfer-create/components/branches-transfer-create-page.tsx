import { Typography, useToast } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import { BranchesOrderCreateActions } from '../../branches-order-create/components/actions';
import { BranchesOrderCreateHeader } from '../../branches-order-create/components/header';
import { BranchesOrderLinesTable } from '../../branches-order-create/components/lines-table';
import { BranchesOrderSearchPanel } from '../../branches-order-create/components/search-panel';
import { BranchesOrderCreateSummaryCards } from '../../branches-order-create/components/summary-cards';
import { useBranchesTransferCreate } from '../hooks/use-branches-transfer-create';

export function BranchesTransferCreatePageContent() {
  const navigate = useNavigate();
  const toast = useToast();
  const state = useBranchesTransferCreate();

  const panelStrongStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
    color: 'var(--color-title)',
  } as const;

  const panelStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    color: 'var(--color-title)',
  } as const;

  const handleSubmit = async () => {
    const result = await state.submit();
    if (result.success) {
      toast.success(
        state.isEditMode
          ? "O'tkazma muvaffaqiyatli tahrirlandi"
          : "O'tkazma muvaffaqiyatli yaratildi",
      );
      navigate('/main-warehouse/branches/transfers?tab=otkazma-qilingan');
      return;
    }
    const validationMessages = new Set([
      "Qayerga (fillial) tanlang",
      "Tanlangan mahsulotlar to'ldirilishi shart",
    ]);
    const message = result.message ?? "Ma'lumotlarni tekshirib qayta urinib ko'ring";
    if (!validationMessages.has(message)) {
      toast.error(message);
    }
  };

  return (
    <section className="space-y-4">
      <BranchesOrderCreateHeader
        onBack={() => navigate('/main-warehouse/branches/transfers')}
        title={state.isEditMode ? "O'tkazmani tahrirlash" : "Yangi tovar o'tkazish"}
        description={
          state.isEditMode
            ? "O'tkazma ma'lumotlarini yangilang."
            : "Ombordan fillialga kirim narxida tovar o'tkazish."
        }
      />

      {state.error ? (
        <Typography variant="caption" tone="warning">
          {state.error}
        </Typography>
      ) : null}

      <BranchesOrderCreateSummaryCards
        branches={state.branches}
        selectedBranchId={state.selectedBranchId}
        onSelectBranch={state.setSelectedBranchId}
        userLabel={state.userLabel}
        orderItemsSum={state.orderItemsSum}
        panelStrongStyle={panelStrongStyle}
        panelStyle={panelStyle}
        showFooter={false}
      />

      <BranchesOrderSearchPanel
        search={state.search}
        onSearchChange={state.setSearch}
        searching={state.searching}
        searchResults={state.searchResults}
        panelStyle={panelStyle}
        panelStrongStyle={panelStrongStyle}
        onAddLine={state.addLine}
        onRemoveLine={state.removeLineByItem}
        editableItems={state.editableItems}
        hasMoreResults={state.hasMoreResults}
        loadingMoreResults={state.loadingMoreResults}
        onLoadMoreResults={state.loadMoreResults}
        variant="transfer"
        searchLabel="Qidiruv"
      />

      <BranchesOrderLinesTable
        isCreateMode={true}
        mode="transfer"
        editableItems={state.editableItems}
        orderItemsSum={state.orderItemsSum}
        panelStyle={panelStyle}
        onRemoveRow={state.removeEditableRow}
        onUpdateRow={state.updateEditableRow}
      />

      <BranchesOrderCreateActions
        submitting={state.submitting || state.loadingInitial}
        onCancel={() => navigate('/main-warehouse/branches/transfers')}
        onSubmit={handleSubmit}
      />
    </section>
  );
}
