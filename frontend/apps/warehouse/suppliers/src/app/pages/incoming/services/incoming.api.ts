export type SupplierOption = {
  id: number;
  name: string;
  telephone?: string | null;
  address?: string | null;
};

export type IncomingEditCheckResponse = {
  editable: boolean;
  statusAllowed: boolean;
  hasRelatedDocuments: boolean;
  hasLotMovements: boolean;
  transactionLocked: boolean;
  reasons: string[];
  relatedDocumentsCount: number;
  lotMovementsCount: number;
};

export type IncomingDeleteCheckResponse = {
  deletable: boolean;
  hasRelatedDocuments: boolean;
  hasLotMovements: boolean;
  transactionLocked: boolean;
  reasons: string[];
  relatedDocumentsCount: number;
  lotMovementsCount: number;
};

const GATEWAY_API_DEFAULT_URL = 'http://localhost:9000/api';
const SUPPLIERS_API_DEFAULT_URL = 'http://localhost:9000/api';

export function normalizeApiBaseUrl() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    GATEWAY_API_DEFAULT_URL
  ).replace(/\/$/, '');
}

function parseList<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];
  if (
    payload &&
    typeof payload === 'object' &&
    Array.isArray((payload as { data?: unknown }).data)
  ) {
    return (payload as { data: T[] }).data;
  }
  return [];
}

function mapSupplierOptions(payload: unknown): SupplierOption[] {
  const source = parseList<Record<string, unknown>>(payload);
  return source
    .map((item): SupplierOption | null => {
      const id = Number(item.id);
      const name = typeof item.name === 'string' ? item.name.trim() : '';
      if (!id || !name) return null;
      return {
        id,
        name,
        telephone: item.telephone ? String(item.telephone) : undefined,
        address: item.address ? String(item.address) : undefined,
      };
    })
    .filter((item): item is SupplierOption => item !== null);
}

function resolveSupplierApiBases(primaryBase: string): string[] {
  return [...new Set([
    primaryBase?.replace(/\/$/, ''),
    normalizeApiBaseUrl(),
    import.meta.env.VITE_SUPPLIERS_API_URL?.replace(/\/$/, ''),
    import.meta.env.VITE_CLIENTS_SUPPLIERS_API_URL?.replace(/\/$/, ''),
    SUPPLIERS_API_DEFAULT_URL,
    GATEWAY_API_DEFAULT_URL,
  ].filter(Boolean))];
}

export async function fetchSuppliers(
  apiBase: string,
): Promise<SupplierOption[]> {
  const apiBases = resolveSupplierApiBases(apiBase);

  for (const base of apiBases) {
    try {
      const response = await fetch(`${base}/suppliers`, {
        credentials: 'include',
      });
      if (!response.ok) continue;
      const payload = await response.json().catch(() => null);
      return mapSupplierOptions(payload);
    } catch {
      continue;
    }
  }

  return [];
}

export async function fetchIncomingEditCheck(
  apiBase: string,
  id: number,
): Promise<IncomingEditCheckResponse> {
  const response = await fetch(`${apiBase}/purchase-receipts/${id}/edit-check`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error('EDIT_CHECK_FAILED');
  }
  const payload = (await response.json().catch(() => null)) as
    | IncomingEditCheckResponse
    | null;

  if (!payload || typeof payload !== 'object') {
    throw new Error('EDIT_CHECK_MALFORMED');
  }

  if (typeof (payload as { editable?: unknown }).editable !== 'boolean') {
    throw new Error('EDIT_CHECK_FAILED');
  }

  return {
    editable: payload.editable,
    statusAllowed:
      typeof payload.statusAllowed === 'boolean' ? payload.statusAllowed : false,
    hasRelatedDocuments:
      typeof payload.hasRelatedDocuments === 'boolean'
        ? payload.hasRelatedDocuments
        : false,
    hasLotMovements:
      typeof payload.hasLotMovements === 'boolean' ? payload.hasLotMovements : false,
    transactionLocked:
      typeof payload.transactionLocked === 'boolean' ? payload.transactionLocked : false,
    reasons: Array.isArray(payload.reasons) ? payload.reasons : [],
    relatedDocumentsCount: Number(payload.relatedDocumentsCount ?? 0),
    lotMovementsCount: Number(payload.lotMovementsCount ?? 0),
  };
}

export async function fetchIncomingDeleteCheck(
  apiBase: string,
  id: number,
): Promise<IncomingDeleteCheckResponse> {
  const response = await fetch(`${apiBase}/purchase-receipts/${id}/delete-check`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error('DELETE_CHECK_FAILED');
  }
  const payload = (await response.json().catch(() => null)) as
    | IncomingDeleteCheckResponse
    | null;

  if (!payload || typeof payload !== 'object') {
    throw new Error('DELETE_CHECK_MALFORMED');
  }

  if (typeof (payload as { deletable?: unknown }).deletable !== 'boolean') {
    throw new Error('DELETE_CHECK_FAILED');
  }

  return {
    deletable: payload.deletable,
    hasRelatedDocuments:
      typeof payload.hasRelatedDocuments === 'boolean'
        ? payload.hasRelatedDocuments
        : false,
    hasLotMovements:
      typeof payload.hasLotMovements === 'boolean' ? payload.hasLotMovements : false,
    transactionLocked:
      typeof payload.transactionLocked === 'boolean' ? payload.transactionLocked : false,
    reasons: Array.isArray(payload.reasons) ? payload.reasons : [],
    relatedDocumentsCount: Number(payload.relatedDocumentsCount ?? 0),
    lotMovementsCount: Number(payload.lotMovementsCount ?? 0),
  };
}
