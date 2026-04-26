import { gatewayApiBase, readJson } from './branches.api.shared';
import type { BranchWorkerUser } from './branch-workers.api.types';
import { toPaginatedResults } from './branch-workers.api.utils';

export async function fetchBranchWorkers(branchId: number): Promise<BranchWorkerUser[]> {
  const params = new URLSearchParams({
    page: '1',
    take: '500',
    branchId: String(branchId),
  });
  const response = await fetch(`${gatewayApiBase()}/users?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) return [];
  return toPaginatedResults<BranchWorkerUser>(await readJson(response));
}

export async function fetchBranchWorkerById(
  userId: number,
): Promise<BranchWorkerUser | null> {
  const response = await fetch(`${gatewayApiBase()}/users/${userId}`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  const payload = await readJson(response);
  if (!payload || typeof payload !== 'object') return null;
  return payload as BranchWorkerUser;
}

