import { Typography, useToast } from '@frontend-nx2/ui';
import { useNavigate } from 'react-router-dom';
import {
  BranchesOrderCreateActions,
  BranchesOrderCreateHeader,
  BranchesOrderCreateSummaryCards,
  BranchesOrderLinesTable,
  BranchesOrderSearchPanel,
} from './components';
import { useBranchesOrderCreate } from './hooks';

export function BranchesOrderCreatePage() {
  const navigate = useNavigate();
  const toast = useToast();
  const {
    isEditMode,
    editOriginalStatus,
    prefillLoading,
    branches,
    userLabel,
    selectedBranchId,
    setSelectedBranchId,
    search,
    setSearch,
    itemType,
    setItemType,
    categoryId,
    setCategoryId,
    categoryOptions,
    searchResults,
    searching,
    loadingMoreResults,
    hasMoreResults,
    loadMoreResults,
    editableItems,
    orderItemsSum,
    submitting,
    error,
    addLine,
    removeLineByItem,
    updateEditableRow,
    removeEditableRow,
    submit,
  } = useBranchesOrderCreate();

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
    const result = await submit();
    if (result.success) {
      toast.success(
        isEditMode
          ? "So'rov muvaffaqiyatli yangilandi"
          : "Buyurtma muvaffaqiyatli yaratildi",
      );
      navigate(
        `/main-warehouse/branches/orders?tab=${
          isEditMode
            ? editOriginalStatus === 'approved'
              ? 'tasdiqlangan'
              : 'sorovlar'
            : 'tasdiqlangan'
        }`,
      );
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
        onBack={() => navigate('/main-warehouse/branches/orders')}
        title={isEditMode ? "So'rovni tahrirlash" : 'Yangi tovar sotish'}
        description={
          isEditMode
            ? "Branch so'rovi mahsulotlari va miqdorlarini yangilang."
            : "Fillialga tovar sotish uchun mahsulotlarni tanlang."
        }
      />

      {prefillLoading ? (
        // eslint-disable-next-line smart-city/i18n-require-t
        <Typography variant="caption" tone="muted">
          So&apos;rov ma&apos;lumotlari yuklanmoqda...
        </Typography>
      ) : null}
      {error ? (
        <Typography variant="caption" tone="warning">
          {error}
        </Typography>
      ) : null}

      <BranchesOrderCreateSummaryCards
        branches={branches}
        selectedBranchId={selectedBranchId}
        onSelectBranch={setSelectedBranchId}
        userLabel={userLabel}
        orderItemsSum={orderItemsSum}
        panelStrongStyle={panelStrongStyle}
        panelStyle={panelStyle}
        showFooter={false}
        isBranchLocked={isEditMode}
      />

      <BranchesOrderSearchPanel
        search={search}
        onSearchChange={setSearch}
        itemType={itemType}
        onItemTypeChange={setItemType}
        categoryId={categoryId}
        onCategoryIdChange={setCategoryId}
        categoryOptions={categoryOptions}
        searching={searching}
        searchResults={searchResults}
        panelStyle={panelStyle}
        panelStrongStyle={panelStrongStyle}
        onAddLine={addLine}
        onRemoveLine={removeLineByItem}
        editableItems={editableItems}
        hasMoreResults={hasMoreResults}
        loadingMoreResults={loadingMoreResults}
        onLoadMoreResults={loadMoreResults}
        variant="order"
        searchLabel="Qidiruv"
      />

      <BranchesOrderLinesTable
        isCreateMode={true}
        mode="order"
        editableItems={editableItems}
        orderItemsSum={orderItemsSum}
        panelStyle={panelStyle}
        onRemoveRow={removeEditableRow}
        onUpdateRow={updateEditableRow}
      />

      <BranchesOrderCreateActions
        submitting={submitting}
        onCancel={() => navigate('/main-warehouse/branches/orders')}
        onSubmit={handleSubmit}
        submitLabel={isEditMode ? 'Saqlash' : "O'tkazish va tasdiqlash"}
      />
    </section>
  );
}
