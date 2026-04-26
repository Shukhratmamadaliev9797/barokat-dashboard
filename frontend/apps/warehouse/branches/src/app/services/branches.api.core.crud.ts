import type { BranchItem, CreateBranchPayload } from './branches.api.types';
import { apiBase, readJson, toArray, toErrorMessage, toObject } from './branches.api.shared';

export async function fetchBranches(): Promise<BranchItem[]> {
  const response = await fetch(`${apiBase()}/branches`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(await readJson(response), "Filliallar ro'yxatini yuklab bo'lmadi"),
    );
  }
  return toArray<BranchItem>(await readJson(response));
}

export async function createBranch(payload: CreateBranchPayload): Promise<BranchItem> {
  const response = await fetch(`${apiBase()}/branches`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const responsePayload = await readJson(response);
  if (!response.ok) {
    throw new Error(toErrorMessage(responsePayload, "Fillial yaratib bo'lmadi"));
  }
  return responsePayload as BranchItem;
}

export async function updateBranch(
  id: number,
  payload: Partial<CreateBranchPayload>,
): Promise<BranchItem> {
  const response = await fetch(`${apiBase()}/branches/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const responsePayload = await readJson(response);
  if (!response.ok) {
    throw new Error(toErrorMessage(responsePayload, "Fillialni yangilab bo'lmadi"));
  }
  return responsePayload as BranchItem;
}

export async function archiveBranch(id: number): Promise<void> {
  const response = await fetch(`${apiBase()}/branches/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(toErrorMessage(await readJson(response), "Fillialni arxivlab bo'lmadi"));
  }
}

export async function archiveBranchWithOptions(
  id: number,
  options?: { reason?: string; force?: boolean },
): Promise<void> {
  const params = new URLSearchParams();
  if (options?.reason?.trim()) params.set('reason', options.reason.trim());
  if (options?.force) params.set('force', 'true');
  const query = params.toString();
  const response = await fetch(`${apiBase()}/branches/${id}${query ? `?${query}` : ''}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(toErrorMessage(await readJson(response), "Fillialni arxivlab bo'lmadi"));
  }
}

export async function restoreBranch(id: number): Promise<BranchItem> {
  const response = await fetch(`${apiBase()}/branches/${id}/restore`, {
    method: 'PATCH',
    credentials: 'include',
  });
  const responsePayload = await readJson(response);
  if (!response.ok) {
    throw new Error(toErrorMessage(responsePayload, "Fillialni tiklab bo'lmadi"));
  }
  return responsePayload as BranchItem;
}

export async function fetchBranchById(id: number): Promise<BranchItem | null> {
  const response = await fetch(`${apiBase()}/branches/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(await readJson(response), "Fillial ma'lumotlarini yuklab bo'lmadi"),
    );
  }
  return toObject<BranchItem>(await readJson(response));
}

