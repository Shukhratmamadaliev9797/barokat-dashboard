import { useEffect, useMemo, useState } from 'react';
import { fetchPermissions } from '../../../services/system-access.api';
import type {
  CompositePermissionViewSection,
  SystemPermission,
} from '../types';
import { buildCompositePermissionViewSections } from '../utils/composite-permission-view';

export function useRoleCreatePermissions() {
  const [permissions, setPermissions] = useState<SystemPermission[]>([]);
  const [permissionIds, setPermissionIds] = useState<number[]>([]);

  useEffect(() => {
    let cancelled = false;

    const loadPermissions = async () => {
      const rows = await fetchPermissions();
      if (cancelled) return;
      setPermissions(rows);
    };

    void loadPermissions();
    return () => {
      cancelled = true;
    };
  }, []);

  const permissionGroups = useMemo<CompositePermissionViewSection[]>(() => {
    return buildCompositePermissionViewSections(permissions);
  }, [permissions]);

  const togglePermission = (ids: number[], checked: boolean) => {
    const normalizedIds = ids.filter((id) => Number.isInteger(id) && id > 0);
    if (!normalizedIds.length) return;

    setPermissionIds((prev) => {
      if (checked) {
        const next = new Set(prev);
        for (const id of normalizedIds) next.add(id);
        return Array.from(next);
      }

      const toRemove = new Set(normalizedIds);
      return prev.filter((id) => !toRemove.has(id));
    });
  };

  const togglePermissionGroup = (ids: number[], checked: boolean) => {
    const normalizedIds = ids.filter((id) => Number.isInteger(id) && id > 0);
    if (!normalizedIds.length) return;

    setPermissionIds((prev) => {
      if (checked) {
        const next = new Set(prev);
        for (const id of normalizedIds) next.add(id);
        return Array.from(next);
      }

      const toRemove = new Set(normalizedIds);
      return prev.filter((id) => !toRemove.has(id));
    });
  };

  return {
    permissionIds,
    permissionGroups,
    togglePermission,
    togglePermissionGroup,
  };
}
