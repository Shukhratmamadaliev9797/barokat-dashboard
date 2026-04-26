import type { BranchesInventoryTableProps } from '../types';
import { BranchesInventoryTableBody } from './branches-inventory-table-body';
import { BranchesInventoryTableFooter } from './branches-inventory-table-footer';
import { BranchesInventoryTableHead } from './branches-inventory-table-head';

export function BranchesInventoryTable({
  rows,
  loading,
  error,
  totalItems,
  tableHeightClass,
}: BranchesInventoryTableProps) {
  return (
    <div
      className="overflow-hidden rounded-xl border"
      style={{
        borderColor: 'var(--color-slate-border)',
        backgroundColor: 'var(--color-panel-strong)',
      }}
    >
      <div className={`${tableHeightClass} overflow-auto`}>
        <table className="w-full border-collapse">
          <BranchesInventoryTableHead />
          <BranchesInventoryTableBody rows={rows} loading={loading} error={error} />
          <BranchesInventoryTableFooter totalItems={totalItems} />
        </table>
      </div>
    </div>
  );
}
