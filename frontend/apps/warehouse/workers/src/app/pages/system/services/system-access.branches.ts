import {
  gatewayApiBase,
  workersApiBase,
  readJson,
  toArray,
} from './system-access.http';
import type { BranchSummary } from './system-access.types';

export async function fetchBranches(): Promise<BranchSummary[]> {
  const response = await fetch(`${gatewayApiBase()}/branches`, {
    credentials: 'include',
  });
  if (!response.ok) return [];
  return toArray<BranchSummary>(await readJson(response));
}

export async function assignUserBranch(
  userId: number,
  branchId: number,
): Promise<boolean> {
  const response = await fetch(`${workersApiBase()}/users/${userId}/branches`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ branchId, isPrimary: true }),
  });
  return response.ok;
}
