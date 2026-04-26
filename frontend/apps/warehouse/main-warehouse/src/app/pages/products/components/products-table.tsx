import { InfoListTable } from '@frontend-nx2/ui';
import type { InventoryListRow } from '../../books/services/inventory-data.api';
import { buildProductsColumns } from './products-table-columns';

type ProductsTableProps = {
  rows: InventoryListRow[];
  isLoading: boolean;
  loadingLabel: string;
  emptyLabel: string;
  onRowOpen: (id: number) => void;
  editLabel: string;
  hardDeleteLabel: string;
  onEdit: (id: number) => void;
  onOpenAktSverka: (id: number) => void;
  onHardDelete: (id: number) => void;
  onToggleHideFromWebApp: (id: number, checked: boolean) => void;
  currentPage?: number;
  onPageChange?: (page: number) => void;
};

export function ProductsTable({
  rows,
  isLoading,
  loadingLabel,
  emptyLabel,
  onRowOpen,
  editLabel,
  hardDeleteLabel,
  onEdit,
  onOpenAktSverka,
  onHardDelete,
  onToggleHideFromWebApp,
  currentPage,
  onPageChange,
}: ProductsTableProps) {
  const columns = buildProductsColumns({
    editLabel,
    hardDeleteLabel,
    onEdit,
    onOpenAktSverka,
    onHardDelete,
    onToggleHideFromWebApp,
  });

  return (
    <InfoListTable
      columns={columns}
      rows={rows}
      rowKey={(row) => row.id}
      isLoading={isLoading}
      loadingLabel={loadingLabel}
      emptyLabel={emptyLabel}
      onRowClick={(row) => onRowOpen(row.id)}
      usePagination
      pageSize={12}
      currentPage={currentPage}
      onPageChange={onPageChange}
    />
  );
}
