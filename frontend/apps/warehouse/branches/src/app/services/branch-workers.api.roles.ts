import { gatewayApiBase, readJson, toArray } from './branches.api.shared';
import type {
  BranchWorkerRole,
  PermissionRow,
} from './branch-workers.api.types';
import { isBranchDefaultPermission } from './branch-workers.api.utils';

export async function fetchWorkerRoles(): Promise<BranchWorkerRole[]> {
  const response = await fetch(`${gatewayApiBase()}/roles`, {
    credentials: 'include',
  });
  if (!response.ok) return [];
  return toArray<BranchWorkerRole>(await readJson(response));
}

export async function ensureBranchDefaultRoleId(): Promise<number | null> {
  const permissionRes = await fetch(`${gatewayApiBase()}/permissions?page=1&take=1000`, {
    credentials: 'include',
  });
  if (!permissionRes.ok) return null;
  const permissionRows = toArray<PermissionRow>(await readJson(permissionRes));
  const permissionIds = permissionRows
    .filter((item) => isBranchDefaultPermission(String(item.path ?? '')))
    .map((item) => Number(item.id))
    .filter((id) => Number.isInteger(id) && id > 0);
  if (!permissionIds.length) return null;

  const roles = await fetchWorkerRoles();
  const existing = roles.find(
    (item) => String(item.name ?? '').trim().toLowerCase() === 'branch_user',
  );
  if (existing?.id) {
    await fetch(`${gatewayApiBase()}/roles/${existing.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        name: 'branch_user',
        description: 'Branch operator role (branch routes only)',
        isSystem: true,
        permissionIds,
      }),
    }).catch(() => null);
    return existing.id;
  }

  const createRes = await fetch(`${gatewayApiBase()}/roles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      name: 'branch_user',
      description: 'Branch operator role (branch routes only)',
      isSystem: true,
      permissionIds,
    }),
  });
  if (!createRes.ok) return null;
  const created = (await readJson(createRes)) as { id?: number } | null;
  return Number(created?.id ?? 0) || null;
}

