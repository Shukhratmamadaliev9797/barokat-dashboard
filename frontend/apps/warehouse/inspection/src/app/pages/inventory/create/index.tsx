import {
  ArchiveConfirmModal,
  IconOutlineButton,
  InventoryProductSearchModal,
  StatusBadge,
  Typography,
} from '@frontend-nx2/ui';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InventoryCreateLinesTable } from './components/inventory-create-lines-table';
import { InventoryCreateMetaSections } from './components/inventory-create-meta-sections';
import { InventoryCreateNotesSection } from './components/inventory-create-notes-section';
import { InventoryCreatePageHeader } from './components/inventory-create-page-header';
import { useInventoryCreateController } from './hooks/use-inventory-create-controller';

const REVISION_POLLING_STORAGE_KEY = 'barakot-revision-polling-enabled';
const REVISION_POLLING_TOGGLE_EVENT = 'barakot:revision-polling-toggle';

export function InventoryCreatePage() {
  const navigate = useNavigate();
  const [confirmAction, setConfirmAction] = useState<
    'start' | 'cancelled' | 'confirmed' | null
  >(null);

  const controller = useInventoryCreateController();
  const selectedCount = controller.lines.filter((line) => Number(line.bookVariantId) > 0).length;

  useEffect(() => {
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!controller.hasUnsavedChanges) return;
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [controller.hasUnsavedChanges]);

  useEffect(() => {
    if (
      controller.currentStatus === 'confirmed' ||
      controller.currentStatus === 'cancelled'
    ) {
      toggleRevisionPolling(false);
    }
  }, [controller.currentStatus]);

  return (
    <section className="space-y-4">
      <InventoryCreatePageHeader
        onBack={() => navigate('/main-warehouse/inspection/inventory')}
        onOpenRoot={() => navigate('/main-warehouse/inspection')}
        onOpenSelf={() => navigate('/main-warehouse/inspection/inventory/yangi')}
        titleBadge={
          controller.currentStatus === 'in_progress' ? (
            <StatusBadge status="in_progress" label="Reviziya qilinmoqda" />
          ) : undefined
        }
      />

      <div className="flex flex-wrap items-center justify-end gap-2">
        {controller.currentStatus !== 'in_progress' ? (
          <IconOutlineButton
            label="Reviziyani boshlash"
            size="sm"
            icon={<StartIcon size={16} />}
            iconColor="#16a34a"
            disabled={
              controller.statusActionLoading !== null ||
              controller.currentStatus === 'confirmed' ||
              controller.currentStatus === 'cancelled'
            }
            onClick={() => setConfirmAction('start')}
          />
        ) : (
          <IconOutlineButton
            label={controller.isSaving ? "Yangilanmoqda..." : "Ma'lumotlarni yangilash"}
            size="sm"
            icon={<RefreshIcon size={16} />}
            iconColor="#2563eb"
            disabled={controller.isSaving || controller.statusActionLoading !== null}
            onClick={() => void controller.saveDraft()}
          />
        )}
      </div>

      {controller.currentStatus === 'in_progress' ? (
        <div className="flex items-center justify-end">
          <Typography variant="caption" tone={controller.hasUnsavedChanges ? 'warning' : 'muted'}>
            {controller.hasUnsavedChanges
              ? "Saqlanmagan o'zgarishlar bor"
              : `Oxirgi saqlangan: ${formatSavedAt(controller.lastSavedAt)}`}
          </Typography>
        </div>
      ) : null}

      <InventoryCreateMetaSections
        countedAtLabel={controller.countedAtLabel}
        currentUserName={controller.currentUserName}
        selectedCount={selectedCount}
        summary={controller.summary}
      />

      <div className="flex flex-wrap items-center justify-end gap-2">
        <IconOutlineButton
          label="Qator qo'shish"
          size="sm"
          icon={<PlusIcon size={16} />}
          iconColor="#2563eb"
          onClick={controller.addLine}
        />
      </div>

      <InventoryCreateLinesTable
        lines={controller.lines}
        totals={controller.tableTotals}
        onOpenSearch={controller.openSearchModalForLine}
        onRemove={controller.removeLine}
        onUpdateCounted={controller.updateCounted}
      />

      <InventoryCreateNotesSection notesForm={controller.notesForm} />

      <InventoryProductSearchModal
        open={controller.isSearchModalOpen}
        query={controller.searchQuery}
        mode={controller.searchMode}
        status={controller.searchStatus}
        items={controller.searchModalItems}
        onQueryChange={controller.setSearchQuery}
        onModeChange={controller.setSearchMode}
        onClose={controller.resetSearchModal}
        onSelect={controller.handleSearchSelect}
      />

      {controller.currentStatus === 'in_progress' ? (
        <div className="flex flex-wrap items-center justify-end gap-2">
          <IconOutlineButton
            label={
              controller.statusActionLoading === 'cancelled'
                ? 'Bekor qilinmoqda...'
                : 'Bekor qilish'
            }
            size="sm"
            icon={<CancelIcon size={16} />}
            iconColor="#dc2626"
            disabled={controller.statusActionLoading !== null}
            onClick={() => setConfirmAction('cancelled')}
          />
          <IconOutlineButton
            label={
              controller.statusActionLoading === 'confirmed'
                ? 'Tasdiqlanmoqda...'
                : controller.needsForceConfirm
                  ? 'Qayta tasdiqlash'
                  : 'Reviziyani tugatib tasdiqlash'
            }
            size="sm"
            icon={<ConfirmIcon size={16} />}
            iconColor="#16a34a"
            disabled={controller.statusActionLoading !== null}
            onClick={() => setConfirmAction('confirmed')}
          />
        </div>
      ) : null}

      <ArchiveConfirmModal
        isOpen={confirmAction !== null}
        status={confirmAction === 'cancelled' ? 'danger' : 'warning'}
        title={
          confirmAction === 'confirmed'
            ? 'Reviziyani tugatib tasdiqlash'
            : confirmAction === 'cancelled'
              ? 'Reviziyani bekor qilish'
              : 'Reviziyani boshlash'
        }
        message={
          confirmAction === 'confirmed'
            ? "Bekor qilinsa status o'zgarmaydi. Tasdiqlansa reviziya yakunlanib natija saqlanadi."
            : confirmAction === 'cancelled'
              ? "Bekor qilinsa status o'zgarmaydi. Tasdiqlansa reviziya bekor qilinadi."
              : "Bekor qilinsa hech narsa o'zgarmaydi. Tasdiqlansa reviziya boshlanadi."
        }
        confirmLabel={
          confirmAction === 'confirmed'
            ? 'Tasdiqlash'
            : confirmAction === 'cancelled'
              ? 'Bekor qilish'
              : 'Boshlash'
        }
        loadingLabel={
          confirmAction === 'confirmed'
            ? 'Tasdiqlanmoqda...'
            : confirmAction === 'cancelled'
              ? 'Bekor qilinmoqda...'
              : 'Boshlanmoqda...'
        }
        isLoading={
          (confirmAction === 'start' &&
            controller.statusActionLoading === 'in_progress') ||
          (confirmAction === 'confirmed' &&
            controller.statusActionLoading === 'confirmed') ||
          (confirmAction === 'cancelled' &&
            controller.statusActionLoading === 'cancelled')
        }
        onClose={() => setConfirmAction(null)}
        onConfirm={async () => {
          const action = confirmAction;
          if (!action) return;
          const targetStatus = action === 'start' ? 'in_progress' : action;
          const changed = await controller.changeStatus(targetStatus);
          if (action === 'start' && changed) {
            toggleRevisionPolling(true);
            setConfirmAction(null);
            return;
          }
          if (changed && (action === 'confirmed' || action === 'cancelled')) {
            toggleRevisionPolling(false);
            navigate('/main-warehouse/inspection/inventory');
            return;
          }
          setConfirmAction(null);
        }}
      />
    </section>
  );
}

function StartIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 6.5v11l9-5.5-9-5.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlusIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CancelIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 7l10 10M17 7 7 17"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ConfirmIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.5 12.5 10 17l8.5-8.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RefreshIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4h-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatSavedAt(value: string | null) {
  if (!value) return "Hali saqlanmagan";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Hali saqlanmagan";
  return date.toLocaleString('uz-UZ');
}

function toggleRevisionPolling(enabled: boolean) {
  try {
    if (enabled) {
      window.localStorage.setItem(REVISION_POLLING_STORAGE_KEY, '1');
    } else {
      window.localStorage.removeItem(REVISION_POLLING_STORAGE_KEY);
    }
  } catch {
    // no-op
  }
  window.dispatchEvent(
    new CustomEvent(REVISION_POLLING_TOGGLE_EVENT, {
      detail: { enabled },
    }),
  );
}
