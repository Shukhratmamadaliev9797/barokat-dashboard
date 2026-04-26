import { useEffect, useMemo, useState } from 'react';
import type { SystemUser } from '../../../services/system-access.api';
import {
  fetchPermissions,
  fetchRole,
  fetchUsers,
  updateRole,
} from '../../../services/system-access.api';
import type { CompositePermissionViewSection, SystemPermission } from '../../create/types';
import { buildCompositePermissionViewSections } from '../../create/utils/composite-permission-view';

export function useRoleDetailData(roleId: number | null, genericErrorText: string) {
  const [roleName, setRoleName] = useState('');
  const [selectedPermissionIds, setSelectedPermissionIds] = useState<number[]>([]);
  const [selectedItemKeys, setSelectedItemKeys] = useState<string[]>([]);
  const [allPermissions, setAllPermissions] = useState<SystemPermission[]>([]);
  const [assignedUsers, setAssignedUsers] = useState<SystemUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!roleId) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    const load = async () => {
      setLoading(true);
      const [role, permissions, users] = await Promise.all([
        fetchRole(roleId),
        fetchPermissions(),
        fetchUsers(),
      ]);
      if (cancelled) return;

      setAllPermissions(permissions);
      setAssignedUsers(users.filter((user) => user.role?.id === roleId));

      if (!role) {
        setError(genericErrorText);
      } else {
        setRoleName(role.name);
        const rolePermissionIds = (role.permissions ?? []).map((item) => item.id);
        const groups = buildCompositePermissionViewSections(permissions);
        const checkedItemKeys = groups
          .flatMap((group) => group.items)
          .filter(
            (item) =>
              item.permissionIds.length > 0 &&
              item.permissionIds.every((id) => rolePermissionIds.includes(id)),
          )
          .map((item) => item.key);

        const nextPermissionIds = Array.from(
          new Set(
            groups
              .flatMap((group) => group.items)
              .filter((item) => checkedItemKeys.includes(item.key))
              .flatMap((item) => item.permissionIds),
          ),
        );

        setSelectedItemKeys(checkedItemKeys);
        setSelectedPermissionIds(nextPermissionIds);
      }
      setLoading(false);
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [roleId, genericErrorText]);

  const permissionGroups = useMemo<CompositePermissionViewSection[]>(
    () => buildCompositePermissionViewSections(allPermissions),
    [allPermissions],
  );

  const recomputePermissionIds = (
    nextItemKeys: string[],
    groups: CompositePermissionViewSection[],
  ) => {
    const nextPermissionIds = Array.from(
      new Set(
        groups
          .flatMap((group) => group.items)
          .filter((item) => nextItemKeys.includes(item.key))
          .flatMap((item) => item.permissionIds),
      ),
    );
    setSelectedPermissionIds(nextPermissionIds);
  };

  const togglePermission = (itemKey: string, checked: boolean) => {
    setSelectedItemKeys((prev) => {
      const next = checked
        ? prev.includes(itemKey)
          ? prev
          : [...prev, itemKey]
        : prev.filter((key) => key !== itemKey);
      recomputePermissionIds(next, permissionGroups);
      return next;
    });
  };

  const togglePermissionGroup = (itemKeys: string[], checked: boolean) => {
    const normalizedKeys = itemKeys.filter(Boolean);
    if (!normalizedKeys.length) return;

    setSelectedItemKeys((prev) => {
      if (checked) {
        const next = Array.from(new Set([...prev, ...normalizedKeys]));
        recomputePermissionIds(next, permissionGroups);
        return next;
      }

      const toRemove = new Set(normalizedKeys);
      const next = prev.filter((key) => !toRemove.has(key));
      recomputePermissionIds(next, permissionGroups);
      return next;
    });
  };

  const save = async () => {
    if (!roleId) return;
    setSaving(true);
    const updated = await updateRole(roleId, {
      permissionIds: selectedPermissionIds,
    });
    setSaving(false);
    if (!updated) {
      setError(genericErrorText);
    }
  };

  return {
    roleName,
    assignedUsers,
    selectedPermissionIds,
    selectedItemKeys,
    permissionGroups,
    loading,
    saving,
    error,
    togglePermission,
    togglePermissionGroup,
    save,
  };
}
