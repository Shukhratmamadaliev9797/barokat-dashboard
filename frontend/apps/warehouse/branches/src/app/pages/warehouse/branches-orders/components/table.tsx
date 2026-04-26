import { InfoListTable } from '@frontend-nx2/ui';
import { useMemo } from 'react';
import { type OrderStatusTab } from '../data';
import type { RequestOrderRow } from '../types';
import { buildBranchesOrdersColumns } from './table-columns';

type BranchesOrdersTableProps = {
  rows: RequestOrderRow[];
  loading: boolean;
  error: string;
  activeTab: OrderStatusTab;
  pendingRequestIds: Set<number>;
  onOpenRequest: (row: RequestOrderRow) => void;
  onEditRequest: (row: RequestOrderRow) => void;
  onApproveRequest: (row: RequestOrderRow) => void;
  onRejectRequest: (row: RequestOrderRow) => void;
  onCancelRequest: (row: RequestOrderRow) => void;
};

export function BranchesOrdersTable({
  rows,
  loading,
  error,
  activeTab,
  pendingRequestIds,
  onOpenRequest,
  onEditRequest,
  onApproveRequest,
  onRejectRequest,
  onCancelRequest,
}: BranchesOrdersTableProps) {
  const rowIndexMap = useMemo(
    () => new Map(rows.map((row, index) => [row.requestId, index + 1])),
    [rows],
  );

  const columns = useMemo(
    () =>
      buildBranchesOrdersColumns({
        activeTab,
        pendingRequestIds,
        rowIndexMap,
        onEditRequest,
        onApproveRequest,
        onRejectRequest,
        onCancelRequest,
      }),
    [
      activeTab,
      onApproveRequest,
      onEditRequest,
      onRejectRequest,
      onCancelRequest,
      pendingRequestIds,
      rowIndexMap,
    ],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={error ? [] : rows}
      rowKey={(row: RequestOrderRow) => row.requestId}
      isLoading={loading}
      loadingLabel="Yuklanmoqda..."
      emptyLabel={error || "Tanlangan filter bo'yicha buyurtmalar topilmadi."}
      onRowClick={onOpenRequest}
      usePagination
      pageSize={12}
    />
  );
}
