import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { hasPermission, type PermissionKey } from '@frontend-nx2/shared';
import type { AuthState } from './auth-slice.js';

export type AuthRootState = {
  auth: AuthState;
};

export function selectPermissionKeys(state: AuthRootState): PermissionKey[] {
  return state.auth.permissionKeys as PermissionKey[];
}

export function selectIsSuperAdmin(state: AuthRootState): boolean {
  return state.auth.isSuperAdmin;
}

export function selectHasPermission(
  state: AuthRootState,
  method: string,
  path: string,
): boolean {
  return hasPermission(
    state.auth.permissionKeys,
    method,
    path,
    state.auth.isSuperAdmin,
  );
}

export function useHasPermission(method: string, path: string): boolean {
  const { permissionKeys, isSuperAdmin } = useSelector(
    (state: AuthRootState) => state.auth,
  );

  return useMemo(
    () => hasPermission(permissionKeys, method, path, isSuperAdmin),
    [permissionKeys, method, path, isSuperAdmin],
  );
}

export function usePermissionChecker() {
  const { permissionKeys, isSuperAdmin } = useSelector(
    (state: AuthRootState) => state.auth,
  );

  return useMemo(
    () => (method: string, path: string) =>
      hasPermission(permissionKeys, method, path, isSuperAdmin),
    [permissionKeys, isSuperAdmin],
  );
}
