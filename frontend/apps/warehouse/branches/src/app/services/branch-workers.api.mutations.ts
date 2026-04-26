import { gatewayApiBase, readJson } from './branches.api.shared';
import { ensureBranchDefaultRoleId } from './branch-workers.api.roles';
import type {
  BranchWorkerHardDeleteCheckResponse,
  BranchWorkerUser,
  DeleteWorkerResult,
} from './branch-workers.api.types';
import { readErrorMessage } from './branch-workers.api.utils';

export async function createBranchWorker(payload: {
  username: string;
  password: string;
  name?: string;
  surname?: string;
  phoneNumber?: string;
  branchId: number;
}): Promise<BranchWorkerUser | null> {
  const roleId = await ensureBranchDefaultRoleId();
  if (!roleId) return null;

  const response = await fetch(`${gatewayApiBase()}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      username: payload.username,
      password: payload.password,
      roleId,
      name: payload.name || undefined,
      surname: payload.surname || undefined,
      phoneNumber: payload.phoneNumber || undefined,
    }),
  });
  const createdPayload = await readJson(response);
  if (!response.ok || !createdPayload || typeof createdPayload !== 'object') return null;

  const createdUser = (createdPayload as { user?: BranchWorkerUser }).user;
  if (!createdUser?.id) return null;

  const assignResponse = await fetch(`${gatewayApiBase()}/users/${createdUser.id}/branches`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ branchId: payload.branchId, isPrimary: true }),
  });
  if (!assignResponse.ok) return null;
  return createdUser;
}

export async function updateBranchWorker(
  userId: number,
  payload: {
    username?: string;
    password?: string;
    name?: string;
    surname?: string;
    phoneNumber?: string;
    employmentStatus?: 'active' | 'terminated';
  },
): Promise<BranchWorkerUser | null> {
  const response = await fetch(`${gatewayApiBase()}/users/${userId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      username: payload.username || undefined,
      password: payload.password || undefined,
      name: payload.name || undefined,
      surname: payload.surname || undefined,
      phoneNumber: payload.phoneNumber || undefined,
      employmentStatus: payload.employmentStatus || undefined,
    }),
  });
  if (!response.ok) return null;
  const updated = (await readJson(response)) as BranchWorkerUser | null;
  if (!updated || typeof updated !== 'object') return null;
  return updated;
}

export async function deleteBranchWorker(userId: number): Promise<DeleteWorkerResult> {
  const response = await fetch(`${gatewayApiBase()}/users/${userId}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (response.ok) return { ok: true };

  const payload = await readJson(response).catch(() => null);
  return {
    ok: false,
    message:
      readErrorMessage(payload) ??
      "Hodimni o'chirib bo'lmadi. U boshqa yozuvlar bilan bog'langan bo'lishi mumkin.",
  };
}

export async function fetchBranchWorkerHardDeleteCheck(
  userId: number,
): Promise<BranchWorkerHardDeleteCheckResponse> {
  const response = await fetch(`${gatewayApiBase()}/users/${userId}/hard-delete-check`, {
    credentials: 'include',
  });
  const payload = await readJson(response).catch(() => null);
  if (!response.ok) {
    throw new Error(readErrorMessage(payload) ?? "O'chirish tekshiruvini olib bo'lmadi");
  }
  return payload as BranchWorkerHardDeleteCheckResponse;
}

export async function assignBranchToWorker(userId: number, branchId: number): Promise<boolean> {
  const response = await fetch(`${gatewayApiBase()}/users/${userId}/branches`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ branchId, isPrimary: true }),
  });
  return response.ok;
}

