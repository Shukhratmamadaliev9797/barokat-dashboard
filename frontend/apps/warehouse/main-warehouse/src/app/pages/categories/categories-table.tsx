import { InfoListTable } from '@frontend-nx2/ui';
import { useMemo, useState } from 'react';
import { buildCategoryColumns } from './components/categories-table-columns';
import type { CategoryRow, VisibleCategoryRow } from './types/categories.types';

type CategoriesTableProps = {
  rows: CategoryRow[];
  isLoading: boolean;
  onRowOpen?: (row: CategoryRow) => void;
  onEdit?: (row: CategoryRow) => void;
  onDelete?: (row: CategoryRow) => void;
  onToggleHomeVisible?: (row: CategoryRow) => void;
  togglingHomeVisibleIds?: number[];
  currentPage?: number;
  onPageChange?: (page: number) => void;
};

export function CategoriesTable({
  rows,
  isLoading,
  onRowOpen,
  onEdit,
  onDelete,
  onToggleHomeVisible,
  togglingHomeVisibleIds = [],
  currentPage,
  onPageChange,
}: CategoriesTableProps) {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);
  const rootRows = useMemo(() => rows.filter((row) => !row.parentId), [rows]);
  const visibleRows = useMemo<VisibleCategoryRow[]>(() => {
    const output: VisibleCategoryRow[] = [];
    for (const row of rootRows) {
      const hasChildren = row.childrenCount > 0;
      output.push({ ...row, isChild: false, depth: 0, hasChildren });
      if (hasChildren && expandedIds.includes(row.id)) {
        for (const child of row.children ?? []) {
          output.push({ ...child, isChild: true, depth: 1, hasChildren: false });
        }
      }
    }
    return output;
  }, [expandedIds, rootRows]);

  const toggleRow = (rowId: number) => {
    setExpandedIds((prev) =>
      prev.includes(rowId) ? prev.filter((id) => id !== rowId) : [...prev, rowId],
    );
  };

  const columns = useMemo(
    () =>
      buildCategoryColumns({
        expandedIds,
        onDelete: onDelete as ((row: VisibleCategoryRow) => void) | undefined,
        onEdit: onEdit as ((row: VisibleCategoryRow) => void) | undefined,
        onToggleHomeVisible: onToggleHomeVisible as ((row: VisibleCategoryRow) => void) | undefined,
        isHomeVisibleToggling: (rowId) => togglingHomeVisibleIds.includes(rowId),
      }),
    [expandedIds, onDelete, onEdit, onToggleHomeVisible, togglingHomeVisibleIds],
  );

  return (
    <InfoListTable
      columns={columns}
      rows={visibleRows}
      rowKey={(row) => row.id}
      isLoading={isLoading}
      loadingLabel="Bo'limlar yuklanmoqda..."
      emptyLabel="Bo'limlar topilmadi"
      pageSize={12}
      currentPage={currentPage}
      onPageChange={onPageChange}
      onRowClick={(row) => {
        if (row.hasChildren && !row.isChild) {
          toggleRow(row.id);
          return;
        }
        onRowOpen?.(row);
      }}
    />
  );
}
