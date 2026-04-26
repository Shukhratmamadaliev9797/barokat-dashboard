import { useEffect, useMemo, useState } from 'react';
import {
  fetchRoles,
  fetchUsers,
  type SystemRole,
  type SystemUser,
} from '../../services/system-access.api';
import type { SystemUsersFilterValues } from '../types';
import { filterSystemUsers } from '../utils/system-users.utils';

type UseSystemUsersDataOptions = {
  loadErrorText: string;
};

type UseSystemUsersDataResult = {
  roles: SystemRole[];
  loading: boolean;
  error: string;
  query: string;
  roleId: string;
  filteredRows: SystemUser[];
  setQuery: (value: string) => void;
  setRoleId: (value: string) => void;
  clearFilters: () => void;
  removeRowById: (id: number) => void;
};

const DEFAULT_FILTERS: SystemUsersFilterValues = {
  query: '',
  roleId: 'all',
};

export function useSystemUsersData({
  loadErrorText,
}: UseSystemUsersDataOptions): UseSystemUsersDataResult {
  const [rows, setRows] = useState<SystemUser[]>([]);
  const [roles, setRoles] = useState<SystemRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<SystemUsersFilterValues>(DEFAULT_FILTERS);

  useEffect(() => {
    let isCancelled = false;

    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const [userRows, roleRows] = await Promise.all([fetchUsers(), fetchRoles()]);
        if (isCancelled) return;
        setRows(userRows);
        setRoles(roleRows);
      } catch {
        if (isCancelled) return;
        setRows([]);
        setRoles([]);
        setError(loadErrorText);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    };

    void load();

    return () => {
      isCancelled = true;
    };
  }, [loadErrorText]);

  const filteredRows = useMemo(() => filterSystemUsers(rows, filters), [rows, filters]);

  return {
    roles,
    loading,
    error,
    query: filters.query,
    roleId: filters.roleId,
    filteredRows,
    setQuery: (value) => setFilters((prev) => ({ ...prev, query: value })),
    setRoleId: (value) => setFilters((prev) => ({ ...prev, roleId: value })),
    clearFilters: () => setFilters(DEFAULT_FILTERS),
    removeRowById: (id) =>
      setRows((prev) => prev.filter((row) => Number(row.id) !== Number(id))),
  };
}
