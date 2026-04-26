import { useEffect, useMemo, useState } from 'react';
import type { WorkerSearchMode, WorkerSearchStatus } from '@frontend-nx2/ui';
import { fetchUsers } from '../../services/system-access.api';
import type { WorkerRow } from '../types';
import { resolveUserMonthlySalary } from '../utils/advance-payment.utils';

export function useWorkerSearch(searchOpen: boolean) {
  const [searchMode, setSearchMode] = useState<WorkerSearchMode>('name');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchStatus, setSearchStatus] = useState<WorkerSearchStatus>('idle');
  const [searchItems, setSearchItems] = useState<WorkerRow[]>([]);

  useEffect(() => {
    if (!searchOpen) return;
    let cancelled = false;

    const loadWorkers = async () => {
      setSearchStatus('loading');
      try {
        const users = await fetchUsers();
        if (cancelled) return;

        const mapped: WorkerRow[] = users.map((user) => {
          const fullName = [user.name, user.surname]
            .map((item) => String(item ?? '').trim())
            .filter(Boolean)
            .join(' ');

          return {
            id: Number(user.id),
            name: fullName || user.username || `#${user.id}`,
            phone: user.phoneNumber ?? null,
            role: user.role?.name ?? null,
            subtitle: user.role?.name ? `Rol: ${user.role.name}` : undefined,
            monthlySalary: resolveUserMonthlySalary(user),
          };
        });

        setSearchItems(mapped);
        setSearchStatus('success');
      } catch {
        if (cancelled) return;
        setSearchItems([]);
        setSearchStatus('error');
      }
    };

    void loadWorkers();
    return () => {
      cancelled = true;
    };
  }, [searchOpen]);

  const filteredSearchItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return searchItems;

    return searchItems.filter((item) =>
      searchMode === 'phone'
        ? String(item.phone ?? '')
            .toLowerCase()
            .includes(query)
        : item.name.toLowerCase().includes(query),
    );
  }, [searchItems, searchMode, searchQuery]);

  const resetSearch = () => {
    setSearchQuery('');
    setSearchMode('name');
  };

  return {
    searchMode,
    setSearchMode,
    searchQuery,
    setSearchQuery,
    searchStatus,
    filteredSearchItems,
    resetSearch,
  };
}

