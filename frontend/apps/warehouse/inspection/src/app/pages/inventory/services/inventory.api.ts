import type {
  InventoryDocument,
  InventoryDocumentListResponse,
  InventoryDocumentLine,
  InventoryDocumentMovement,
} from '../types/inventory.types';

const GATEWAY_API_DEFAULT_URL = 'http://localhost:9000/api';

export type WarehouseInventoryLineLite = {
  bookVariantId: number;
  onHandQuantity: number;
  warehousePurchasePrice?: number | null;
};

export class InventoryApiError extends Error {
  status?: number;
  payload?: unknown;

  constructor(message: string, options?: { status?: number; payload?: unknown }) {
    super(message);
    this.name = 'InventoryApiError';
    this.status = options?.status;
    this.payload = options?.payload;
  }
}

export function normalizeApiBaseUrl() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    GATEWAY_API_DEFAULT_URL
  ).replace(/\/$/, '');
}

async function ensureOk(response: Response, fallback: string) {
  if (response.ok) return;
  const payload = (await response.json().catch(() => null)) as
    | { message?: string }
    | null;
  const message =
    (typeof payload?.message === 'string' && payload.message.trim()) || fallback;
  throw new InventoryApiError(message, {
    status: response.status,
    payload,
  });
}

export async function fetchInventoryDocuments(params?: {
  page?: number;
  limit?: number;
  status?: string;
  warehouseId?: number;
}): Promise<InventoryDocumentListResponse> {
  const apiBase = normalizeApiBaseUrl();
  const search = new URLSearchParams();
  search.set('page', String(params?.page ?? 1));
  search.set('limit', String(params?.limit ?? 100));
  if (params?.status) search.set('status', params.status);
  if (params?.warehouseId != null) {
    search.set('warehouseId', String(params.warehouseId));
  }
  const response = await fetch(
    `${apiBase}/inventory-documents?${search.toString()}`,
    {
      credentials: 'include',
    },
  );
  await ensureOk(
    response,
    "Inventarizatsiya ro'yxatini olishda xatolik yuz berdi",
  );
  const payload = (await response
    .json()
    .catch(() => null)) as InventoryDocumentListResponse | null;
  return payload ?? { data: [], total: 0, page: 1, limit: 100 };
}

export async function fetchInventoryDocument(
  id: number,
): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(`${apiBase}/inventory-documents/${id}`, {
    credentials: 'include',
  });
  await ensureOk(response, 'Inventarizatsiya hujjati topilmadi');
  return (await response.json()) as InventoryDocument;
}

export async function fetchInventoryDocumentMovements(
  id: number,
): Promise<InventoryDocumentMovement[]> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(
    `${apiBase}/inventory-documents/${id}/movements`,
    {
      credentials: 'include',
    },
  );
  if (response.status === 401 || response.status === 403) {
    return [];
  }
  await ensureOk(
    response,
    'Reviziya harakatlari roʻyxatini olishda xatolik yuz berdi',
  );
  const payload = (await response.json().catch(() => null)) as
    | { movements?: InventoryDocumentMovement[] }
    | null;
  return Array.isArray(payload?.movements) ? payload.movements : [];
}

export async function createInventoryDocument(input: {
  warehouseId?: number;
  countedAt: string;
  notes?: string;
  lines?: Array<
    Pick<
      InventoryDocumentLine,
      'bookVariantId' | 'countedQuantity' | 'systemQuantity'
    >
  >;
}): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(`${apiBase}/inventory-documents`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  await ensureOk(
    response,
    'Inventarizatsiya hujjatini yaratishda xatolik yuz berdi',
  );
  return (await response.json()) as InventoryDocument;
}

export async function updateInventoryDocument(input: {
  id: number;
  countedAt?: string;
  notes?: string;
  lines?: Array<
    Pick<
      InventoryDocumentLine,
      'bookVariantId' | 'countedQuantity' | 'systemQuantity'
    >
  >;
}): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(`${apiBase}/inventory-documents/${input.id}`, {
    method: 'PATCH',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      countedAt: input.countedAt,
      notes: input.notes,
      lines: input.lines,
    }),
  });
  await ensureOk(
    response,
    'Inventarizatsiya hujjatini saqlashda xatolik yuz berdi',
  );
  return (await response.json()) as InventoryDocument;
}

export async function startInventoryDocument(
  id: number,
): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(`${apiBase}/inventory-documents/${id}/start`, {
    method: 'POST',
    credentials: 'include',
  });
  await ensureOk(response, 'Inventarizatsiyani boshlashda xatolik yuz berdi');
  return (await response.json()) as InventoryDocument;
}

export async function confirmInventoryDocument(
  id: number,
  options?: { force?: boolean },
): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(`${apiBase}/inventory-documents/${id}/confirm`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ force: Boolean(options?.force) }),
  });
  await ensureOk(response, 'Inventarizatsiya tasdiqlashda xatolik yuz berdi');
  return (await response.json()) as InventoryDocument;
}

export async function cancelInventoryDocument(
  id: number,
): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(`${apiBase}/inventory-documents/${id}/cancel`, {
    method: 'POST',
    credentials: 'include',
  });
  await ensureOk(response, 'Inventarizatsiya bekor qilishda xatolik yuz berdi');
  return (await response.json()) as InventoryDocument;
}

export async function fetchCurrentWarehouseInventory(): Promise<
  WarehouseInventoryLineLite[]
> {
  const apiBase = normalizeApiBaseUrl();
  const endpoints = ['/inventory-batches', '/stock-lots'];

  for (const endpoint of endpoints) {
    const response = await fetch(`${apiBase}${endpoint}`, {
      credentials: 'include',
    }).catch(() => null);
    if (!response?.ok) continue;

    const payload = (await response.json().catch(() => null)) as unknown;
    const rows = Array.isArray(payload)
      ? payload
      : payload && typeof payload === 'object' && Array.isArray((payload as { data?: unknown[] }).data)
        ? (payload as { data: unknown[] }).data
        : [];

    const byVariant = new Map<number, WarehouseInventoryLineLite>();
    for (const item of rows) {
      if (!item || typeof item !== 'object') continue;
      const raw = item as Record<string, unknown>;
      const bookVariantId = Number(raw.bookVariantId ?? 0);
      if (!Number.isInteger(bookVariantId) || bookVariantId <= 0) continue;

      const quantity = Number(
        raw.quantity ?? raw.remainingQuantity ?? raw.onHandQuantity ?? 0,
      );
      const unitCost = Number(raw.costPrice ?? raw.purchasePrice ?? 0);

      const current = byVariant.get(bookVariantId) ?? {
        bookVariantId,
        onHandQuantity: 0,
        warehousePurchasePrice: null,
      };

      current.onHandQuantity += Number.isFinite(quantity) ? quantity : 0;
      if (Number.isFinite(unitCost) && unitCost > 0) {
        current.warehousePurchasePrice = unitCost;
      }
      byVariant.set(bookVariantId, current);
    }

    return Array.from(byVariant.values());
  }

  return [];
}
