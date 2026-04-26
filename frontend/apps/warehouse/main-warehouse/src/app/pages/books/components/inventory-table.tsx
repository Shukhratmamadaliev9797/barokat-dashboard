import { InfoListTable } from '@frontend-nx2/ui';
import type { InventoryListRow } from '../services/inventory-data.api';
import { buildInventoryTableColumns } from './inventory-table-columns';

type InventoryTableProps = {
  rows: InventoryListRow[];
  isLoading: boolean;
  loadingLabel: string;
  emptyLabel: string;
  onRowOpen: (id: number) => void;
  editLabel: string;
  addVariantLabel: string;
  hardDeleteLabel: string;
  aktSverkaLabel: string;
  onEdit: (id: number) => void;
  onAddVariant: (id: number) => void;
  onHardDelete: (id: number) => void;
  onOpenAktSverka: (id: number) => void;
  onToggleHideFromWebApp: (id: number, checked: boolean) => void;
  canOpenRow: boolean;
  canEdit: boolean;
  canAddVariant: boolean;
  canHardDelete: boolean;
  canOpenAktSverka: boolean;
  canToggleHideFromWebApp: boolean;
  noEditReason: string;
  noAddVariantReason: string;
  noHardDeleteReason: string;
  noAktSverkaReason: string;
  noToggleHideReason: string;
  canViewTable: boolean;
  noViewReason: string;
  currentPage?: number;
  onPageChange?: (page: number) => void;
};

export function InventoryTable(props: InventoryTableProps) {
  const columns = buildInventoryTableColumns({
    editLabel: props.editLabel,
    addVariantLabel: props.addVariantLabel,
    hardDeleteLabel: props.hardDeleteLabel,
    aktSverkaLabel: props.aktSverkaLabel,
    onEdit: props.onEdit,
    onAddVariant: props.onAddVariant,
    onHardDelete: props.onHardDelete,
    onOpenAktSverka: props.onOpenAktSverka,
    onToggleHideFromWebApp: props.onToggleHideFromWebApp,
    canEdit: props.canEdit,
    canAddVariant: props.canAddVariant,
    canHardDelete: props.canHardDelete,
    canOpenAktSverka: props.canOpenAktSverka,
    canToggleHideFromWebApp: props.canToggleHideFromWebApp,
    noEditReason: props.noEditReason,
    noAddVariantReason: props.noAddVariantReason,
    noHardDeleteReason: props.noHardDeleteReason,
    noAktSverkaReason: props.noAktSverkaReason,
    noToggleHideReason: props.noToggleHideReason,
  });

  return (
    <div className="relative">
      <InfoListTable
        columns={columns}
        rows={props.rows}
        rowKey={(row) => row.id}
        isLoading={props.isLoading}
        loadingLabel={props.loadingLabel}
        emptyLabel={props.emptyLabel}
        onRowClick={
          props.canOpenRow && props.canViewTable
            ? (row) => props.onRowOpen(row.id)
            : undefined
        }
        usePagination
        pageSize={12}
        currentPage={props.currentPage}
        onPageChange={props.onPageChange}
      />
      {!props.canViewTable ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-start justify-center px-4 pt-4">
          <div
            className="rounded-md border px-3 py-2 text-sm"
            style={{
              borderColor: 'var(--color-orange)',
              backgroundColor: 'var(--color-panel)',
              color: 'var(--color-title)',
            }}
          >
            {props.noViewReason}
          </div>
        </div>
      ) : null}
    </div>
  );
}
