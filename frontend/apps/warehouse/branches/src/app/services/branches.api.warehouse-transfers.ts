import type {
  BranchWarehouseTransferItem,
  BranchWarehouseTransferStatus,
} from './branches.api.types';
import {
  apiBase,
  readJson,
  toArray,
  toErrorMessage,
  toObject,
} from './branches.api.shared';

export async function fetchBranchWarehouseTransfers(
  branchId: number,
  status?: BranchWarehouseTransferStatus,
): Promise<BranchWarehouseTransferItem[]> {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  const suffix = params.toString() ? `?${params.toString()}` : '';

  const response = await fetch(
    `${apiBase()}/branches/${branchId}/warehouse-transfers${suffix}`,
    {
      credentials: 'include',
    },
  );
  if (!response.ok) {
    throw new Error(
      toErrorMessage(
        await readJson(response),
        "O'tkazmalar ro'yxatini yuklab bo'lmadi",
      ),
    );
  }
  return toArray<BranchWarehouseTransferItem>(await readJson(response));
}

export async function fetchBranchWarehouseTransferById(
  id: number,
  branchId?: number,
): Promise<BranchWarehouseTransferItem | null> {
  const response = await fetch(`${apiBase()}/warehouse-transfers/${id}`, {
    credentials: 'include',
  });
  const body = await readJson(response);
  if (response.status === 404 && Number(branchId) > 0) {
    const fallbackResponse = await fetch(
      `${apiBase()}/branches/${Number(branchId)}/warehouse-transfers`,
      { credentials: 'include' },
    );
    const fallbackBody = await readJson(fallbackResponse);
    if (!fallbackResponse.ok) {
      throw new Error(
        toErrorMessage(fallbackBody, "O'tkazma ma'lumotini yuklab bo'lmadi"),
      );
    }
    const found = toArray<BranchWarehouseTransferItem>(fallbackBody).find(
      (row) => Number(row.id) === Number(id),
    );
    if (!found) {
      throw new Error("O'tkazma topilmadi");
    }
    return found;
  }
  if (!response.ok) {
    throw new Error(
      toErrorMessage(body, "O'tkazma ma'lumotini yuklab bo'lmadi"),
    );
  }
  return toObject<BranchWarehouseTransferItem>(body);
}

export async function createBranchWarehouseTransfer(
  branchId: number,
  payload: {
    sourceWarehouseId: number;
    notes?: string;
    lines: Array<{
      bookVariantId: number;
      quantity: number;
      branchSalePrice?: number;
      branchRetailPrice?: number;
    }>;
  },
): Promise<BranchWarehouseTransferItem | null> {
  const response = await fetch(
    `${apiBase()}/branches/${branchId}/warehouse-transfers`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    },
  );
  const body = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(body, "Yangi o'tkazma yaratib bo'lmadi"),
    );
  }
  return toObject<BranchWarehouseTransferItem>(body);
}

export async function updateBranchWarehouseTransfer(
  id: number,
  payload: {
    branchId?: number;
    sourceWarehouseId: number;
    notes?: string;
    lines: Array<{
      bookVariantId: number;
      quantity: number;
      branchSalePrice?: number;
      branchRetailPrice?: number;
    }>;
  },
): Promise<BranchWarehouseTransferItem | null> {
  const response = await fetch(`${apiBase()}/warehouse-transfers/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  const body = await readJson(response);
  if (!response.ok) {
    throw new Error(toErrorMessage(body, "O'tkazmani tahrirlab bo'lmadi"));
  }
  return toObject<BranchWarehouseTransferItem>(body);
}

export async function cancelBranchWarehouseTransfer(
  id: number,
  reason?: string,
): Promise<BranchWarehouseTransferItem | null> {
  const response = await fetch(`${apiBase()}/warehouse-transfers/${id}/cancel`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ reason }),
  });
  const body = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(body, "O'tkazmani bekor qilib bo'lmadi"),
    );
  }
  return toObject<BranchWarehouseTransferItem>(body);
}

export async function deliverBranchWarehouseTransfer(
  id: number,
): Promise<BranchWarehouseTransferItem | null> {
  const response = await fetch(`${apiBase()}/warehouse-transfers/${id}/deliver`, {
    method: 'POST',
    credentials: 'include',
  });
  const body = await readJson(response);
  if (!response.ok) {
    throw new Error(
      toErrorMessage(body, "O'tkazmani yetkazildi holatiga o'tkazib bo'lmadi"),
    );
  }
  return toObject<BranchWarehouseTransferItem>(body);
}

export async function archiveBranchWarehouseTransfer(id: number): Promise<void> {
  const response = await fetch(`${apiBase()}/warehouse-transfers/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      toErrorMessage(await readJson(response), "O'tkazmani arxivlab bo'lmadi"),
    );
  }
}
