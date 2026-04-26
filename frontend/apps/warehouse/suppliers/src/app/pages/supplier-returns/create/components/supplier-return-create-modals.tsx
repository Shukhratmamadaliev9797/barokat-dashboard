import { InventoryProductSearchModal, SupplierSearchModal } from '@frontend-nx2/ui';
import type { SupplierReturnCreatePageProps } from '../types';

export function SupplierReturnCreateModals({
  controller,
}: SupplierReturnCreatePageProps) {
  return (
    <>
      <InventoryProductSearchModal
        open={controller.searchOpen}
        query={controller.searchQuery}
        mode={controller.searchMode}
        status={controller.searchStatus}
        items={controller.searchItems}
        onQueryChange={controller.setSearchQuery}
        onModeChange={controller.setSearchMode}
        onClose={() => controller.setSearchOpen(false)}
        onSelect={controller.onSelectProduct}
      />
      <SupplierSearchModal
        isOpen={controller.supplierSearchOpen}
        query={controller.supplierSearchQuery}
        mode={controller.supplierSearchMode}
        status="success"
        items={controller.filteredSupplierItems}
        selectedId={controller.selectedSupplierId ? Number(controller.selectedSupplierId) : null}
        onQueryChange={controller.setSupplierSearchQuery}
        onModeChange={controller.setSupplierSearchMode}
        onClose={() => controller.setSupplierSearchOpen(false)}
        onSelect={controller.onSelectSupplier}
      />
    </>
  );
}
