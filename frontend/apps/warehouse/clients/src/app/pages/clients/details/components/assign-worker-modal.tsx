import { useMemo, useState } from 'react';
import {
  DeleteIcon,
  EditIcon,
  IconOutlineButton,
  ModalLayout,
  SearchSelectInput,
  Typography,
  WorkerSearchModal,
  type WorkerSearchItem,
  type WorkerSearchMode,
  type WorkerSearchStatus,
} from '@frontend-nx2/ui';
import type { WorkerOption } from '../../../../services/clients.api';

type AssignWorkerModalProps = {
  isOpen: boolean;
  assigning: boolean;
  title: string;
  workers: WorkerOption[];
  selectedWorkerId: string;
  onClose: () => void;
  onSave: () => void;
  onWorkerChange: (value: string) => void;
};

export function AssignWorkerModal({
  isOpen,
  assigning,
  title,
  workers,
  selectedWorkerId,
  onClose,
  onSave,
  onWorkerChange,
}: AssignWorkerModalProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMode, setSearchMode] = useState<WorkerSearchMode>('name');
  const [searchQuery, setSearchQuery] = useState('');

  const searchItems = useMemo<WorkerSearchItem[]>(
    () =>
      workers.map((worker) => ({
        id: worker.id,
        name:
          String(worker.name ?? worker.label ?? '')
            .replace(/\s+/g, ' ')
            .trim() || `#${worker.id}`,
        phone: worker.phone ?? null,
        address: worker.address ?? null,
      })),
    [workers],
  );

  const filteredSearchItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return searchItems;
    return searchItems.filter((item) =>
      searchMode === 'phone'
        ? String(item.phone ?? item.name).toLowerCase().includes(query)
        : item.name.toLowerCase().includes(query),
    );
  }, [searchItems, searchMode, searchQuery]);

  const selectedWorkerLabel = useMemo(() => {
    const selectedId = Number(selectedWorkerId);
    if (!Number.isFinite(selectedId) || selectedId <= 0) return '';
    const worker = workers.find((item) => item.id === selectedId);
    if (!worker) return '';
    return (
      String(worker.name ?? worker.label ?? '')
        .replace(/\s+/g, ' ')
        .trim() || `#${worker.id}`
    );
  }, [selectedWorkerId, workers]);

  const searchStatus: WorkerSearchStatus = 'success';

  return (
    <>
      <ModalLayout
        isOpen={isOpen}
        onClose={onClose}
        disableClose={assigning}
        widthClassName="max-w-[520px]"
        title={title}
        description="Xaridorga biriktiriladigan hodimni tanlang."
        footer={
          <div className="flex flex-wrap items-center justify-end gap-2">
            <IconOutlineButton
              label="Bekor qilish"
              size="sm"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={onClose}
              disabled={assigning}
            />
            <IconOutlineButton
              label={assigning ? 'Saqlanmoqda...' : 'Saqlash'}
              size="sm"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              onClick={onSave}
              disabled={assigning}
            />
          </div>
        }
      >
        <div className="space-y-2">
          <SearchSelectInput
            name="assignedWorker"
            label="Hodim"
            value={selectedWorkerLabel}
            onChange={() => undefined}
            placeholder="Hodimni tanlash uchun bosing..."
            readOnly
            onFocus={() => setSearchOpen(true)}
            onClick={() => setSearchOpen(true)}
          />
          {workers.length === 0 ? (
            <Typography variant="caption" tone="muted">
              Asosiy ombor hodimlari topilmadi.
            </Typography>
          ) : null}
        </div>
      </ModalLayout>

      <WorkerSearchModal
        isOpen={searchOpen}
        query={searchQuery}
        mode={searchMode}
        status={searchStatus}
        items={filteredSearchItems}
        selectedId={selectedWorkerId ? Number(selectedWorkerId) : null}
        onQueryChange={setSearchQuery}
        onModeChange={setSearchMode}
        onClose={() => setSearchOpen(false)}
        onSelect={(item: WorkerSearchItem) => {
          onWorkerChange(String(item.id));
          setSearchOpen(false);
        }}
      />
    </>
  );
}
