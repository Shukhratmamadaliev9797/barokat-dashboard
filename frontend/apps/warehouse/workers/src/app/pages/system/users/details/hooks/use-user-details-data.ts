import { useEffect, useMemo, useState } from 'react';
import {
  fetchUserActivity,
  fetchEmployeeSalaryCycles,
  fetchPermissions,
  fetchUser,
  type EmployeeActionLogRow,
  type EmployeeSalaryCycle,
  type SystemPermission,
  type SystemUser,
} from '../../../services/system-access.api';
import type { CompositePermissionViewSection } from '../../../roles/create/types';
import { buildCompositePermissionViewSections } from '../../../roles/create/utils/composite-permission-view';
import { resolveUserFullName } from '../utils/user-details.utils';

export function useUserDetailsData(userId: number | null) {
  const [user, setUser] = useState<SystemUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [cycleLoading, setCycleLoading] = useState(true);
  const [activityLoading, setActivityLoading] = useState(true);
  const [error, setError] = useState('');
  const [cycles, setCycles] = useState<EmployeeSalaryCycle[]>([]);
  const [activityRows, setActivityRows] = useState<EmployeeActionLogRow[]>([]);
  const [allPermissions, setAllPermissions] = useState<SystemPermission[]>([]);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      setError('Hodim topilmadi');
      return;
    }

    let cancelled = false;

    const loadUser = async () => {
      setLoading(true);
      const [row, permissions] = await Promise.all([
        fetchUser(userId),
        fetchPermissions(),
      ]);
      if (cancelled) return;
      setAllPermissions(permissions);

      if (!row) {
        setError('Hodim topilmadi');
      } else {
        setError('');
      }
      setUser(row);
      setLoading(false);
    };

    void loadUser();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setActivityLoading(false);
      return;
    }

    let cancelled = false;

    const loadActivity = async () => {
      setActivityLoading(true);
      const page = await fetchUserActivity(userId, { limit: 100, offset: 0 });
      if (cancelled) return;
      setActivityRows(page.results);
      setActivityLoading(false);
    };

    void loadActivity();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  useEffect(() => {
    if (!userId) {
      setCycleLoading(false);
      return;
    }

    let cancelled = false;

    const loadCycles = async () => {
      setCycleLoading(true);
      const rows = await fetchEmployeeSalaryCycles(userId);
      if (cancelled) return;
      setCycles(rows);
      setCycleLoading(false);
    };

    void loadCycles();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const fullName = useMemo(() => resolveUserFullName(user), [user]);

  const permissionGroups = useMemo<CompositePermissionViewSection[]>(
    () => buildCompositePermissionViewSections(allPermissions),
    [allPermissions],
  );

  const selectedItemKeys = useMemo(() => {
    const rolePermissionIds = new Set(
      (user?.role?.permissions ?? []).map((item) => Number(item.id ?? 0)),
    );
    return permissionGroups
      .flatMap((group) => group.items)
      .filter(
        (item) =>
          item.permissionIds.length > 0 &&
          item.permissionIds.every((id) => rolePermissionIds.has(id)),
      )
      .map((item) => item.key);
  }, [permissionGroups, user]);

  return {
    user,
    loading,
    cycleLoading,
    activityLoading,
    error,
    cycles,
    activityRows,
    fullName,
    permissionGroups,
    selectedItemKeys,
  };
}
