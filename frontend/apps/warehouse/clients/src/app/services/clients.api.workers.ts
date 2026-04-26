import type { ClientItem, WorkerOption } from './clients.api.types';
import {
  AnyClientRecord,
  extractRows,
  readJson,
  workersApiBase,
} from './clients.api.shared';

export async function fetchWorkersOptions(): Promise<WorkerOption[]> {
  const base = workersApiBase();
  const response = await fetch(`${base}/users?page=1&take=100`, {
    credentials: 'include',
  });
  if (!response.ok) return [];

  const rows = extractRows<AnyClientRecord>(await readJson(response));
  const users = rows
    .map((row): (WorkerOption & { isMainWarehouse: boolean }) | null => {
      const id = Number(row.id);
      if (!Number.isFinite(id) || id <= 0) return null;
      const fullName = String(
        row.fullName ??
          row.name ??
          row.displayName ??
          `${String(row.firstName ?? row.firstname ?? '').trim()} ${String(
            row.lastName ?? row.lastname ?? row.surname ?? '',
          ).trim()}`.trim(),
      )
        .replace(/\s+/g, ' ')
        .trim();
      const username = String(row.username ?? '').trim();
      const label = fullName || username || `#${id}`;
      const phone = String(
        row.phoneNumber ?? row.phone ?? row.telephone ?? '',
      ).trim();
      const address = String(row.address ?? row.location ?? '').trim();
      return {
        id,
        label,
        name: fullName || undefined,
        phone: phone || null,
        address: address || null,
        isMainWarehouse: true,
      };
    })
    .filter((item): item is WorkerOption & { isMainWarehouse: boolean } =>
      Boolean(item),
    );

  const filtered = await Promise.all(
    users.map(async (user) => {
      try {
        const branchResponse = await fetch(
          `${base}/users/${user.id}/branches`,
          { credentials: 'include' },
        );
        if (!branchResponse.ok) return user;
        const branchRows = extractRows<{ branchId?: number }>(
          await readJson(branchResponse),
        );
        const hasBranch = branchRows.some((row) => Number(row?.branchId) > 0);
        return { ...user, isMainWarehouse: !hasBranch };
      } catch {
        return user;
      }
    }),
  );

  return filtered
    .filter((user) => user.isMainWarehouse)
    .map(({ id, label, name, phone, address }) => ({
      id,
      label,
      name,
      phone,
      address,
    }));
}

export async function hydrateAssignedWorkerNames(
  items: ClientItem[],
): Promise<ClientItem[]> {
  const needsHydration = items.some(
    (item) =>
      item.assignedUserId && !String(item.assignedUserName ?? '').trim(),
  );
  if (!needsHydration) return items;

  const workers = await fetchWorkersOptions();
  if (workers.length === 0) return items;
  const byId = new Map<number, string>(
    workers.map((worker) => [worker.id, worker.label]),
  );

  return items.map((item) => {
    if (!item.assignedUserId) return item;
    if (String(item.assignedUserName ?? '').trim()) return item;
    const fallback = byId.get(item.assignedUserId);
    return fallback ? { ...item, assignedUserName: fallback } : item;
  });
}
