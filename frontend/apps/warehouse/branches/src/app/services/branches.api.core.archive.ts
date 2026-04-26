import type {
  BranchArchiveCheckResponse,
  BranchHardDeleteCheckResponse,
} from './branches.api.types';
import { apiBase, readJson, toErrorMessage } from './branches.api.shared';

export async function fetchBranchArchiveCheck(
  id: number,
): Promise<BranchArchiveCheckResponse> {
  const response = await fetch(`${apiBase()}/branches/${id}/archive-check`, {
    credentials: 'include',
  });
  const responsePayload = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(responsePayload, "Arxivlash tekshiruvini olib bo'lmadi"),
    );
  }
  return responsePayload as BranchArchiveCheckResponse;
}

export async function fetchBranchHardDeleteCheck(
  id: number,
): Promise<BranchHardDeleteCheckResponse> {
  const response = await fetch(`${apiBase()}/branches/${id}/hard-delete-check`, {
    credentials: 'include',
  });
  const responsePayload = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(responsePayload, "O'chirish tekshiruvini olib bo'lmadi"),
    );
  }
  return responsePayload as BranchHardDeleteCheckResponse;
}

export async function hardDeleteBranch(id: number): Promise<void> {
  const response = await fetch(`${apiBase()}/branches/${id}/hard-delete`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(await readJson(response), "Fillialni o'chirib bo'lmadi"),
    );
  }
}

