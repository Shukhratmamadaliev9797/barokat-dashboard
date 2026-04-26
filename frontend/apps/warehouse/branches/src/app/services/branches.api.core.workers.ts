import type {
  BranchWorkerItem,
  CurrentUserBranchAssignment,
} from './branches.api.types';
import {
  gatewayApiBase,
  readJson,
  toArray,
  toErrorMessage,
  toObject,
} from './branches.api.shared';

export async function fetchBranchWorkers(
  branchId: number,
): Promise<BranchWorkerItem[]> {
  const params = new URLSearchParams({
    page: '1',
    take: '500',
    branchId: String(branchId),
  });
  const response = await fetch(`${gatewayApiBase()}/users?${params.toString()}`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(
        await readJson(response),
        "Bog'langan hodimlar ro'yxatini yuklab bo'lmadi",
      ),
    );
  }
  return toArray<BranchWorkerItem>(await readJson(response));
}

export async function fetchCurrentUserBranchAssignments(): Promise<
  CurrentUserBranchAssignment[]
> {
  const response = await fetch(`${gatewayApiBase()}/auth/me`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(
        await readJson(response),
        "Foydalanuvchi filiali ma'lumotini yuklab bo'lmadi",
      ),
    );
  }

  const payload = toObject<{
    user?: {
      id?: number;
      branchAssignments?: CurrentUserBranchAssignment[];
    };
    id?: number;
    branchAssignments?: CurrentUserBranchAssignment[];
  }>(await readJson(response));

  const directRows = payload?.branchAssignments ?? payload?.user?.branchAssignments ?? [];
  const normalizedDirectRows = directRows.filter(
    (item) => Number.isInteger(Number(item?.branchId)) && Number(item.branchId) > 0,
  );
  if (normalizedDirectRows.length > 0) return normalizedDirectRows;

  const userId = Number(payload?.user?.id ?? payload?.id);
  if (!Number.isInteger(userId) || userId <= 0) return [];

  const assignmentsResponse = await fetch(`${gatewayApiBase()}/users/${userId}/branches`, {
    credentials: 'include',
  });
  if (!assignmentsResponse.ok) {
    throw new Error(
      toErrorMessage(
        await readJson(assignmentsResponse),
        "Foydalanuvchi filiali ma'lumotini yuklab bo'lmadi",
      ),
    );
  }

  const assignmentsPayload = await readJson(assignmentsResponse);
  const rows = toArray<CurrentUserBranchAssignment>(assignmentsPayload);
  return rows.filter(
    (item) => Number.isInteger(Number(item?.branchId)) && Number(item.branchId) > 0,
  );
}

