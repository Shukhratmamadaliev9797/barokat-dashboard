import type {
  InventoryDocument,
  InventoryDocumentListResponse,
  InventoryDocumentLine,
  InventoryDocumentMovement,
} from '../types/inventory.types';

const GATEWAY_API_DEFAULT_URL = 'http://localhost:9000/api';

export type BranchInventoryLineLite = {
  bookVariantId: number;
  onHandQuantity: number;
  warehousePurchasePrice?: number | null;
  salePrice?: number | null;
  retailPrice?: number | null;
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
}): Promise<InventoryDocumentListResponse> {
  const apiBase = normalizeApiBaseUrl();
  const search = new URLSearchParams();
  search.set('page', String(params?.page ?? 1));
  search.set('limit', String(params?.limit ?? 100));
  if (params?.status) search.set('status', params.status);
  const response = await fetch(
    `${apiBase}/branch/inventory-documents?${search.toString()}`,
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
  const response = await fetch(`${apiBase}/branch/inventory-documents/${id}`, {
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
    `${apiBase}/branch/inventory-documents/${id}/movements`,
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
  branchId?: number;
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
  const response = await fetch(`${apiBase}/branch/inventory-documents`, {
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
  const response = await fetch(
    `${apiBase}/branch/inventory-documents/${input.id}`,
    {
      method: 'PATCH',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        countedAt: input.countedAt,
        notes: input.notes,
        lines: input.lines,
      }),
    },
  );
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
  const response = await fetch(
    `${apiBase}/branch/inventory-documents/${id}/start`,
    {
      method: 'POST',
      credentials: 'include',
    },
  );
  await ensureOk(response, 'Inventarizatsiyani boshlashda xatolik yuz berdi');
  return (await response.json()) as InventoryDocument;
}

export async function confirmInventoryDocument(
  id: number,
  options?: { force?: boolean },
): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(
    `${apiBase}/branch/inventory-documents/${id}/confirm`,
    {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ force: Boolean(options?.force) }),
    },
  );
  await ensureOk(response, 'Inventarizatsiya tasdiqlashda xatolik yuz berdi');
  return (await response.json()) as InventoryDocument;
}

export async function cancelInventoryDocument(
  id: number,
): Promise<InventoryDocument> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(
    `${apiBase}/branch/inventory-documents/${id}/cancel`,
    {
      method: 'POST',
      credentials: 'include',
    },
  );
  await ensureOk(response, 'Inventarizatsiya bekor qilishda xatolik yuz berdi');
  return (await response.json()) as InventoryDocument;
}

export async function fetchCurrentBranchInventory(): Promise<BranchInventoryLineLite[]> {
  const apiBase = normalizeApiBaseUrl();
  const response = await fetch(`${apiBase}/branch/inventory`, {
    credentials: 'include',
  });
  await ensureOk(response, "Fillial inventarini olishda xatolik yuz berdi");
  const payload = (await response.json().catch(() => null)) as unknown;
  if (!Array.isArray(payload)) return [];
  return payload
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const raw = item as Record<string, unknown>;
      const bookVariantId = Number(raw.bookVariantId ?? 0);
      if (!Number.isInteger(bookVariantId) || bookVariantId <= 0) return null;
      return {
        bookVariantId,
        onHandQuantity: Number(raw.onHandQuantity ?? 0),
        warehousePurchasePrice:
          raw.warehousePurchasePrice == null ? null : Number(raw.warehousePurchasePrice),
        salePrice: raw.salePrice == null ? null : Number(raw.salePrice),
        retailPrice: raw.retailPrice == null ? null : Number(raw.retailPrice),
      } satisfies BranchInventoryLineLite;
    })
    .filter((item): item is BranchInventoryLineLite => item !== null);
}
