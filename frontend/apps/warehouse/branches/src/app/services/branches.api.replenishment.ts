import type {
  BranchInventoryItem,
  BranchReplenishmentRequestDetails,
  BranchReplenishmentRequestItem,
  BranchRequestStatus,
} from './branches.api.types';
import {
  apiBase,
  readJson,
  toArray,
  toErrorMessage,
  toObject,
} from './branches.api.shared';

export async function fetchBranchInventory(
  branchId: number,
): Promise<BranchInventoryItem[]> {
  const response = await fetch(`${apiBase()}/branches/${branchId}/inventory`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(
        await readJson(response),
        "Fillial inventarini yuklab bo'lmadi",
      ),
    );
  }
  return toArray<BranchInventoryItem>(await readJson(response));
}

export async function fetchBranchReplenishmentRequests(
  branchId: number,
  status?: BranchRequestStatus,
): Promise<BranchReplenishmentRequestItem[]> {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  const suffix = params.toString() ? `?${params.toString()}` : '';

  const response = await fetch(
    `${apiBase()}/branches/${branchId}/replenishment-requests${suffix}`,
    { credentials: 'include' },
  );
  if (!response.ok) {
    throw new Error(
      toErrorMessage(
        await readJson(response),
        "So'rovlar ro'yxatini yuklab bo'lmadi",
      ),
    );
  }
  return toArray<BranchReplenishmentRequestItem>(await readJson(response));
}

export async function fetchBranchReplenishmentRequestById(
  id: number,
): Promise<BranchReplenishmentRequestDetails | null> {
  const response = await fetch(`${apiBase()}/replenishment-requests/${id}`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(
        await readJson(response),
        "So'rov ma'lumotini yuklab bo'lmadi",
      ),
    );
  }
  return toObject<BranchReplenishmentRequestDetails>(await readJson(response));
}

export async function updateBranchReplenishmentRequestStatus(
  id: number,
  status: BranchRequestStatus,
): Promise<BranchReplenishmentRequestDetails | null> {
  const endpointMap: Partial<Record<BranchRequestStatus, string>> = {
    submitted: 'submit',
    approved: 'approve',
    rejected: 'reject',
    delivered: 'delivered',
    fulfilled: 'delivered',
    cancelled: 'cancel',
  };
  const endpoint = endpointMap[status];
  if (!endpoint) {
    throw new Error(
      "Tanlangan status backend workflow'da qo'llab-quvvatlanmaydi",
    );
  }

  const shouldSendBody = status !== 'submitted';
  const response = await fetch(
    `${apiBase()}/replenishment-requests/${id}/${endpoint}`,
    {
      method: 'POST',
      credentials: 'include',
      headers: shouldSendBody
        ? { 'Content-Type': 'application/json' }
        : undefined,
      body: shouldSendBody ? JSON.stringify({}) : undefined,
    },
  );

  const payload = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(payload, "So'rov statusini yangilab bo'lmadi"),
    );
  }
  return toObject<BranchReplenishmentRequestDetails>(payload);
}

export async function archiveBranchReplenishmentRequest(
  id: number,
): Promise<void> {
  const response = await fetch(`${apiBase()}/replenishment-requests/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(await readJson(response), "So'rovni arxivlab bo'lmadi"),
    );
  }
}

export async function updateSubmittedBranchReplenishmentRequest(
  id: number,
  payload: {
    sourceWarehouseId?: number;
    notes?: string;
    lines: Array<{
      bookVariantId: number;
      requestedQuantity: number;
      transferUnitPrice?: number;
    }>;
  },
): Promise<BranchReplenishmentRequestDetails | null> {
  const response = await fetch(`${apiBase()}/replenishment-requests/${id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(body, "So'rovni tahrirlab bo'lmadi"),
    );
  }
  return toObject<BranchReplenishmentRequestDetails>(body);
}
