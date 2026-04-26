import { useMemo, useState } from 'react';
import {
  WorkerSearchModal,
  type WorkerSearchItem,
  type WorkerSearchMode,
  type WorkerSearchStatus,
} from '@frontend-nx2/ui';
import type { WorkerListItem } from '../types';

type WorkerAktSverkaWorkerSearchProps = {
  isOpen: boolean;
  workerOptions: WorkerListItem[];
  selectedWorkerId: number;
  onClose: () => void;
  onSelectWorker: (workerId: number) => void;
};

export function WorkerAktSverkaWorkerSearch({
  isOpen,
  workerOptions,
  selectedWorkerId,
  onClose,
  onSelectWorker,
}: WorkerAktSverkaWorkerSearchProps) {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<WorkerSearchMode>('name');

  const status: WorkerSearchStatus = 'success';

  const items = useMemo<WorkerSearchItem[]>(() => {
    const normalized = query.trim().toLowerCase();
    return workerOptions
      .filter((item) => {
        if (!normalized) return true;
        if (mode === 'phone') {
          return String(item.phoneNumber ?? '')
            .toLowerCase()
            .includes(normalized);
        }
        return String(item.name ?? '')
          .toLowerCase()
          .includes(normalized);
      })
      .map((item) => ({
        id: item.id,
        name: item.name || '-',
        phone: item.phoneNumber || '-',
        role: '-',
        address: '-',
      }));
  }, [mode, query, workerOptions]);

  return (
    <WorkerSearchModal
      isOpen={isOpen}
      query={query}
      mode={mode}
      status={status}
      items={items}
      selectedId={selectedWorkerId || null}
      onQueryChange={setQuery}
      onModeChange={setMode}
      onClose={onClose}
      onSelect={(item) => {
        onClose();
        onSelectWorker(item.id);
      }}
    />
  );
}

