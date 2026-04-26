import { useEffect, useMemo, useState } from 'react';
import {
  BranchSearchModal,
  type BranchSearchItem,
  type BranchSearchMode,
} from '@frontend-nx2/ui';
import { type BranchItem } from '../services/branches.api';

type GlobalBranchSearchModalProps = {
  isOpen: boolean;
  branches: BranchItem[];
  selectedId?: number | null;
  onClose: () => void;
  onSelect: (branchId: number) => void;
};

export function GlobalBranchSearchModal({
  isOpen,
  branches,
  selectedId = null,
  onClose,
  onSelect,
}: GlobalBranchSearchModalProps) {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<BranchSearchMode>('name');

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setMode('name');
  }, [isOpen]);

  const branchSearchItems = useMemo<BranchSearchItem[]>(
    () =>
      branches.map((item) => ({
        id: item.id,
        name: item.name,
        phone: item.phoneNumber ?? null,
        subtitle: item.addressLine1 ?? undefined,
      })),
    [branches],
  );

  const filteredBranchSearchItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return branchSearchItems;
    return branchSearchItems.filter((item) =>
      mode === 'phone'
        ? String(item.phone ?? '')
            .toLowerCase()
            .includes(normalizedQuery)
        : item.name.toLowerCase().includes(normalizedQuery),
    );
  }, [branchSearchItems, mode, query]);

  return (
    <BranchSearchModal
      isOpen={isOpen}
      query={query}
      mode={mode}
      status="success"
      items={filteredBranchSearchItems}
      selectedId={selectedId}
      title="Fillial qidirish"
      description="Qidirib, kerakli fillialni tanlang."
      emptyLabel="Fillial topilmadi"
      onQueryChange={setQuery}
      onModeChange={setMode}
      onClose={onClose}
      onSelect={(item: BranchSearchItem) => onSelect(item.id)}
    />
  );
}
