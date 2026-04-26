import { Injectable } from '@nestjs/common';
import { Role } from '../entities/role.entity';

type PermissionKey = `${string} ${string}`;

/**
 * Canonical RBAC evaluator used by every runtime (NestJS, Python, Java, etc.).
 * Keep this logic language-agnostic: it only depends on persisted roles and
 * permissions plus normalized HTTP metadata.
 */
@Injectable()
export class AccessControlService {
  getPermissionKeysFromRole(role?: Role | null): Set<PermissionKey> {
    const keys = new Set<PermissionKey>();
    if (!role) return keys;
    for (const permission of role.permissions || []) {
      if (permission?.method && permission?.path) {
        keys.add(this.toKey(permission.method, permission.path));
      }
    }
    return keys;
  }

  matchRequest(
    method: string,
    path: string,
    permissions: Set<PermissionKey>,
  ): boolean {
    const normalizedMethod = (method || 'GET').toUpperCase();
    const normalizedPath = normalizePath(path);

    for (const key of permissions) {
      const [permMethod, permPath] = splitKey(key);
      if (permMethod !== normalizedMethod) continue;
      if (matchPath(normalizedPath, permPath)) return true;
    }

    return false;
  }

  private toKey(method: string, path: string): PermissionKey {
    return `${method.toUpperCase()} ${normalizePath(path)}`;
  }
}

function splitKey(key: PermissionKey): [string, string] {
  const [method, ...rest] = key.split(' ');
  return [method, rest.join(' ')];
}

function normalizePath(path: string): string {
  const clean = (path || '/').split('?')[0].trim();
  if (!clean) return '/';
  const normalized = clean.startsWith('/') ? clean : `/${clean}`;
  if (normalized === '/') return '/';
  return normalized.replace(/\/+$/, '');
}

function matchPath(requestPath: string, permissionPath: string): boolean {
  const req = normalizePath(requestPath);
  const perm = normalizePath(permissionPath);

  if (req.toLowerCase() === perm.toLowerCase()) return true;

  const reqSegments = req.split('/').filter(Boolean);
  const permSegments = perm.split('/').filter(Boolean);
  if (reqSegments.length !== permSegments.length) return false;

  for (let index = 0; index < permSegments.length; index += 1) {
    const permissionSegment = permSegments[index];
    const requestSegment = reqSegments[index];
    const isPlaceholder =
      permissionSegment === '*' ||
      permissionSegment.startsWith(':') ||
      (/^\{[^/]+\}$/.test(permissionSegment) &&
        permissionSegment.length > 2);

    if (isPlaceholder) continue;
    if (permissionSegment.toLowerCase() !== requestSegment.toLowerCase()) {
      return false;
    }
  }

  return true;
}
