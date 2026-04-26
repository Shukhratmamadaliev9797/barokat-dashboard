import {
  readJson,
  toArray,
  toObject,
  workersApiBase,
} from './system-access.http';
import type {
  EmployeeActionLogPage,
  EmployeeActionLogRow,
  RoleDeleteResult,
  SystemRole,
  SystemUser,
  UserBranchAssignment,
  UserHardDeleteCheckResponse,
} from './system-access.types';

export async function fetchUsers(): Promise<SystemUser[]> {
  const params = new URLSearchParams({
    page: '1',
    take: '500',
    scope: 'warehouse',
  });
  const response = await fetch(`${workersApiBase()}/users?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) return [];
  return toArray<SystemUser>(await readJson(response));
}

export async function fetchUser(id: number): Promise<SystemUser | null> {
  const response = await fetch(`${workersApiBase()}/users/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  return toObject<SystemUser>(await readJson(response));
}

export async function fetchUserBranches(
  id: number,
): Promise<UserBranchAssignment[]> {
  const response = await fetch(`${workersApiBase()}/users/${id}/branches`, {
    credentials: 'include',
  });
  if (!response.ok) return [];
  return toArray<UserBranchAssignment>(await readJson(response));
}

export async function fetchUserActivity(
  id: number,
  query?: {
    limit?: number;
    offset?: number;
    module?: string;
    action?: string;
    entityType?: string;
    from?: string;
    to?: string;
  },
): Promise<EmployeeActionLogPage> {
  const params = new URLSearchParams();
  const limit = Number(query?.limit ?? 50);
  const offset = Number(query?.offset ?? 0);

  params.set('limit', String(Number.isFinite(limit) ? Math.max(1, Math.min(200, limit)) : 50));
  params.set('offset', String(Number.isFinite(offset) ? Math.max(0, offset) : 0));
  if (query?.module?.trim()) params.set('module', query.module.trim());
  if (query?.action?.trim()) params.set('action', query.action.trim());
  if (query?.entityType?.trim()) params.set('entityType', query.entityType.trim());
  if (query?.from?.trim()) params.set('from', query.from.trim());
  if (query?.to?.trim()) params.set('to', query.to.trim());

  const response = await fetch(
    `${workersApiBase()}/users/${id}/activity?${params.toString()}`,
    { credentials: 'include' },
  );

  if (!response.ok) {
    return {
      total: 0,
      limit: Number(params.get('limit') ?? 50),
      offset: Number(params.get('offset') ?? 0),
      results: [],
    };
  }

  const payload = await readJson(response);
  const data =
    payload && typeof payload === 'object' && !Array.isArray(payload)
      ? (payload as Partial<EmployeeActionLogPage>)
      : {};

  return {
    total: Number(data.total ?? 0),
    limit: Number(data.limit ?? Number(params.get('limit') ?? 50)),
    offset: Number(data.offset ?? Number(params.get('offset') ?? 0)),
    results: Array.isArray(data.results)
      ? (data.results as EmployeeActionLogRow[])
      : [],
  };
}

export async function fetchLoggedInUser(): Promise<SystemUser | null> {
  const response = await fetch(`${workersApiBase()}/auth/me`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  const data = await readJson(response);
  if (!data || typeof data !== 'object') return null;

  const directUser = (data as { user?: unknown }).user;
  if (
    directUser &&
    typeof directUser === 'object' &&
    !Array.isArray(directUser)
  ) {
    return directUser as SystemUser;
  }

  const nestedUser = (data as { data?: { user?: unknown } }).data?.user;
  if (
    nestedUser &&
    typeof nestedUser === 'object' &&
    !Array.isArray(nestedUser)
  ) {
    return nestedUser as SystemUser;
  }

  return null;
}

export async function createUser(payload: {
  username?: string;
  password?: string;
  roleId?: number;
  name?: string;
  surname?: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  monthlySalary?: number;
  arrivalTime?: string;
  departureTime?: string;
}): Promise<SystemUser | null> {
  const response = await fetch(`${workersApiBase()}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;
  const data = await readJson(response);
  if (data && typeof data === 'object') {
    const nested = (data as { user?: unknown }).user;
    if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
      return nested as SystemUser;
    }
  }
  return null;
}

export async function updateUser(
  id: number,
  payload: {
    username?: string;
    password?: string;
    roleId?: number;
    name?: string;
    surname?: string;
    phoneNumber?: string;
    email?: string;
    address?: string;
    monthlySalary?: number;
    arrivalTime?: string;
    departureTime?: string;
    employmentStatus?: 'active' | 'terminated';
  },
): Promise<boolean> {
  const response = await fetch(`${workersApiBase()}/users/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return response.ok;
}

export async function deleteUser(id: number): Promise<boolean> {
  const response = await fetch(`${workersApiBase()}/users/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return response.ok;
}

export async function fetchUserHardDeleteCheck(
  id: number,
): Promise<UserHardDeleteCheckResponse> {
  const response = await fetch(`${workersApiBase()}/users/${id}/hard-delete-check`, {
    credentials: 'include',
  });
  const payload = await readJson(response);
  if (!response.ok) {
    const message =
      typeof (payload as { message?: unknown })?.message === 'string'
        ? String((payload as { message?: string }).message)
        : "O'chirish tekshiruvini olib bo'lmadi";
    throw new Error(message);
  }
  return payload as UserHardDeleteCheckResponse;
}

export async function fetchRoles(): Promise<SystemRole[]> {
  const response = await fetch(`${workersApiBase()}/roles`, {
    credentials: 'include',
  });
  if (!response.ok) return [];
  return toArray<SystemRole>(await readJson(response));
}

export async function fetchRole(id: number): Promise<SystemRole | null> {
  const response = await fetch(`${workersApiBase()}/roles/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  return toObject<SystemRole>(await readJson(response));
}

export async function fetchPermissions(): Promise<
  Array<{ id: number; method: string; path: string }>
> {
  const response = await fetch(
    `${workersApiBase()}/permissions?page=1&take=1000`,
    { credentials: 'include' },
  );
  if (!response.ok) return [];
  const rows = toArray<{ id: number; method: string; path: string }>(
    await readJson(response),
  );
  const deduped = new Map<
    string,
    { id: number; method: string; path: string }
  >();
  for (const item of rows) {
    const method = String(item.method ?? '')
      .trim()
      .toUpperCase();
    const path = String(item.path ?? '').trim();
    if (!method || !path) continue;
    const key = `${method} ${path}`;
    if (!deduped.has(key))
      deduped.set(key, { id: Number(item.id ?? 0), method, path });
  }
  return Array.from(deduped.values());
}

export async function createRole(payload: {
  name: string;
  permissionIds: number[];
}): Promise<SystemRole | null> {
  const response = await fetch(`${workersApiBase()}/roles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;
  return toObject<SystemRole>(await readJson(response));
}

export async function updateRole(
  id: number,
  payload: Partial<{
    name: string;
    permissionIds: number[];
  }>,
): Promise<SystemRole | null> {
  const response = await fetch(`${workersApiBase()}/roles/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;
  return toObject<SystemRole>(await readJson(response));
}

export async function deleteRole(id: number): Promise<RoleDeleteResult> {
  const response = await fetch(`${workersApiBase()}/roles/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (response.ok) return { ok: true, reasons: [] };

  const payload = await readJson(response);
  const row =
    payload && typeof payload === 'object' && !Array.isArray(payload)
      ? (payload as Record<string, unknown>)
      : {};
  const message = typeof row.message === 'string' ? row.message : undefined;
  const reasonsRaw = Array.isArray(row.reasons) ? row.reasons : [];
  const reasons = reasonsRaw
    .map((item) => (typeof item === 'string' ? item.trim() : ''))
    .filter((item) => item.length > 0);

  if (reasons.length > 0) return { ok: false, reasons, message };
  if (message) return { ok: false, reasons: [message], message };
  return { ok: false, reasons: ["Rolni o'chirib bo'lmadi"], message };
}
