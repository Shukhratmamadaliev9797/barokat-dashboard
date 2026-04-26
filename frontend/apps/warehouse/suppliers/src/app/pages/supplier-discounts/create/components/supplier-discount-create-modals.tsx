import { IncomingSearchModal, SupplierSearchModal } from '@frontend-nx2/ui';
import { SupplierDiscountIncomingExpanded } from './supplier-discount-incoming-expanded';
import type { IncomingLine } from '../types';

type SupplierDiscountCreateModalsProps = {
  incomingModalOpen: boolean;
  incomingQuery: string;
  incomingDateFilter: string;
  loadingIncomings: boolean;
  incomingSearchItems: Array<{ id: number; documentNumber: string; receivedAt: string }>;
  incomingId: string;
  expandedIncomingId: number | null;
  incomingLinesLoadingId: number | null;
  incomingLinesMap: Record<number, IncomingLine[]>;
  onIncomingQueryChange: (value: string) => void;
  onIncomingDateFilterChange: (value: string) => void;
  onIncomingRowClick: (item: { id: number }) => void;
  onIncomingClose: () => void;
  onIncomingSelect: (item: { id: number }) => void;
  supplierModalOpen: boolean;
  supplierQuery: string;
  supplierSearchMode: 'name' | 'phone';
  supplierStatus: 'success' | 'idle';
  filteredSupplierItems: Array<{
    id: number;
    name: string;
    phone: string | null;
    address: string | null;
  }>;
  supplierId: string;
  onSupplierQueryChange: (value: string) => void;
  onSupplierModeChange: (value: 'name' | 'phone') => void;
  onSupplierClose: () => void;
  onSupplierSelect: (item: { id: number }) => void;
};

export function SupplierDiscountCreateModals({
  incomingModalOpen,
  incomingQuery,
  incomingDateFilter,
  loadingIncomings,
  incomingSearchItems,
  incomingId,
  expandedIncomingId,
  incomingLinesLoadingId,
  incomingLinesMap,
  onIncomingQueryChange,
  onIncomingDateFilterChange,
  onIncomingRowClick,
  onIncomingClose,
  onIncomingSelect,
  supplierModalOpen,
  supplierQuery,
  supplierSearchMode,
  supplierStatus,
  filteredSupplierItems,
  supplierId,
  onSupplierQueryChange,
  onSupplierModeChange,
  onSupplierClose,
  onSupplierSelect,
}: SupplierDiscountCreateModalsProps) {
  return (
    <>
      <IncomingSearchModal
        isOpen={incomingModalOpen}
        query={incomingQuery}
        dateFilterValue={incomingDateFilter}
        status={loadingIncomings ? 'loading' : 'success'}
        items={incomingSearchItems}
        selectedId={incomingId ? Number(incomingId) : null}
        expandedId={expandedIncomingId}
        title="Kirimlar ro'yxati"
        description="Tanlangan ta'minotchiga tegishli kirim hujjatini tanlang."
        width={1120}
        widthClassName="max-w-4xl"
        bodyClassName="min-h-[620px]"
        bodyStyle={{ maxHeight: '86vh' }}
        minResultsHeightClassName="h-[28rem] min-h-[28rem]"
        onQueryChange={onIncomingQueryChange}
        onDateFilterChange={onIncomingDateFilterChange}
        onRowClick={onIncomingRowClick}
        renderExpandedContent={(item) => (
          <SupplierDiscountIncomingExpanded
            incomingId={item.id}
            lines={incomingLinesMap[item.id] ?? []}
            loadingIncomingId={incomingLinesLoadingId}
          />
        )}
        onClose={onIncomingClose}
        onSelect={onIncomingSelect}
      />

      <SupplierSearchModal
        isOpen={supplierModalOpen}
        query={supplierQuery}
        mode={supplierSearchMode}
        status={supplierStatus}
        items={filteredSupplierItems}
        selectedId={supplierId ? Number(supplierId) : null}
        title="Ta'minotchi qidirish"
        description="Chegirma uchun ta'minotchini tanlang."
        widthClassName="max-w-4xl"
        onQueryChange={onSupplierQueryChange}
        onModeChange={onSupplierModeChange}
        onClose={onSupplierClose}
        onSelect={onSupplierSelect}
      />
    </>
  );
}
