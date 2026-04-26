import type { ReactNode } from 'react';
import { useHasPermission } from './permissions.js';

type PermissionGateProps = {
  method: string;
  path: string;
  children: ReactNode;
  fallback?: ReactNode;
};

export function PermissionGate({
  method,
  path,
  children,
  fallback = null,
}: PermissionGateProps) {
  const allowed = useHasPermission(method, path);
  if (!allowed) return fallback;
  return children;
}
