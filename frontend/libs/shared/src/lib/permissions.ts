import type { Permission, User } from '@frontend-nx2/interfaces';

export type PermissionKey = `${string}:${string}`;

export function normalizePermissionPath(path: string): string {
  if (!path) return '';
  if (path.startsWith('/api/')) {
    return path.slice('/api'.length);
  }
  if (path === '/api') {
    return '/';
  }
  return path;
}

export function buildPermissionKey(
  method: string,
  path: string,
): PermissionKey {
  const normalizedMethod = method.trim().toUpperCase();
  const normalizedPath = normalizePermissionPath(path.trim());
  return `${normalizedMethod}:${normalizedPath}` as PermissionKey;
}

export function buildPermissionKeys(permissions: Permission[] = []): string[] {
  return permissions.map((permission) =>
    buildPermissionKey(permission.method, permission.path),
  );
}

export function isSuperAdmin(user: User | null | undefined): boolean {
  return user?.role?.name === 'super_admin';
}

export function hasPermission(
  permissionKeys: readonly string[],
  method: string,
  path: string,
  _isAdmin = false,
): boolean {
  const key = buildPermissionKey(method, path);
  return permissionKeys.includes(key);
}
