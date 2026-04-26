import { BackButton, InfoListTable } from '@frontend-nx2/ui';
import { useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BranchesPageHeader } from '../../../../../components/branches-page-header';
import { useBranchInventoryDetails } from '../hooks';
import type { InventoryRow } from '../types';
import { BranchInventoryDetailsFilters } from './branch-inventory-details-filters';
import { useBranchInventoryDetailsColumns } from './branch-inventory-details-columns';
import { BranchInventoryPriceModal } from './branch-inventory-price-modal';

export function BranchInventoryDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const branchId = Number(id ?? 0);

  const {
    branch,
    canSaveSellingPrice,
    closeEditModal,
    editingRow,
    filteredRows,
    loading,
    openEditModal,
    query,
    retailPriceInput,
    salePriceInput,
    saveSellingPrice,
    savingPrice,
    setQuery,
    setRetailPriceInput,
    setSalePriceInput,
  } = useBranchInventoryDetails({ branchId });

  const handleSave = useCallback(() => {
    void saveSellingPrice();
  }, [saveSellingPrice]);

  const columns = useBranchInventoryDetailsColumns({
    filteredRows,
    onEditPrices: openEditModal,
  });

  return (
    <section className="space-y-4">
      <BranchesPageHeader
        title={`${branch?.name || '-'} inventari`}
        description="Fillialdagi mahsulotlar qoldig'i va sotish narxlari."
        icon={<HeaderIcon />}
        action={
          <BackButton onClick={() => navigate('/main-warehouse/branches/inventory')} />
        }
      />

      <BranchInventoryDetailsFilters
        query={query}
        setQuery={setQuery}
        reset={() => setQuery('')}
      />

      <InfoListTable
        columns={columns}
        rows={filteredRows}
        rowKey={(row: InventoryRow) => row.id}
        isLoading={loading}
        loadingLabel="Yuklanmoqda..."
        emptyLabel="Inventar topilmadi"
        showOrderColumn={false}
      />

      <BranchInventoryPriceModal
        productName={editingRow?.productName}
        isOpen={editingRow !== null}
        salePriceInput={salePriceInput}
        setSalePriceInput={setSalePriceInput}
        retailPriceInput={retailPriceInput}
        setRetailPriceInput={setRetailPriceInput}
        savingPrice={savingPrice}
        canSaveSellingPrice={canSaveSellingPrice}
        onClose={closeEditModal}
        onSave={handleSave}
      />
    </section>
  );
}

function HeaderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M3 7l9-4 9 4-9 4-9-4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 7v10l9 4 9-4V7M12 11v10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
