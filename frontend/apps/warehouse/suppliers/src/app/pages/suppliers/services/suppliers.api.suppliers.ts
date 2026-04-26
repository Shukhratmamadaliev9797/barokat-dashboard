import { readJson, toArray, toObject } from './suppliers.api.shared';
import type {
  SupplierAktSverkaResponse,
  SupplierBalanceResponse,
  SupplierCreatePayload,
  SupplierItem,
  SupplierUpdatePayload,
} from './suppliers.api.types';
import { mapSupplier } from './suppliers.api.mappers';

export async function fetchSuppliersList(
  apiBase: string,
): Promise<SupplierItem[]> {
  const response = await fetch(`${apiBase}/suppliers`, {
    credentials: 'include',
  });
  if (!response.ok) return [];

  const rows = toArray<Record<string, unknown>>(await readJson(response));
  return rows
    .map(mapSupplier)
    .filter((item): item is SupplierItem => Boolean(item));
}

export async function fetchSupplierById(
  apiBase: string,
  supplierId: number,
): Promise<SupplierItem | null> {
  const response = await fetch(`${apiBase}/suppliers/${supplierId}`, {
    credentials: 'include',
  });
  if (response.ok) {
    return mapSupplier(
      toObject<Record<string, unknown>>(await readJson(response)) ?? {},
    );
  }

  const archivedResponse = await fetch(`${apiBase}/suppliers/${supplierId}/read`, {
    credentials: 'include',
  });
  if (!archivedResponse.ok) return null;

  return mapSupplier(
    toObject<Record<string, unknown>>(await readJson(archivedResponse)) ?? {},
  );
}

export async function createSupplier(
  apiBase: string,
  payload: SupplierCreatePayload,
): Promise<SupplierItem | null> {
  const response = await fetch(`${apiBase}/suppliers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;

  return mapSupplier(
    toObject<Record<string, unknown>>(await readJson(response)) ?? {},
  );
}

export async function updateSupplier(
  apiBase: string,
  supplierId: number,
  payload: SupplierUpdatePayload,
): Promise<SupplierItem | null> {
  const response = await fetch(`${apiBase}/suppliers/${supplierId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;

  return mapSupplier(
    toObject<Record<string, unknown>>(await readJson(response)) ?? {},
  );
}

export async function fetchSupplierBalance(
  apiBase: string,
  supplierId: number,
): Promise<SupplierBalanceResponse | null> {
  const response = await fetch(`${apiBase}/suppliers/${supplierId}/balance`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  return toObject<SupplierBalanceResponse>(await readJson(response));
}

export async function fetchSupplierAktSverka(
  apiBase: string,
  supplierId: number,
): Promise<SupplierAktSverkaResponse | null> {
  const response = await fetch(`${apiBase}/suppliers/${supplierId}/akt-sverka`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  return toObject<SupplierAktSverkaResponse>(await readJson(response));
}

export async function fetchSupplierReconciliation(
  apiBase: string,
  supplierId: number,
): Promise<SupplierAktSverkaResponse | null> {
  const response = await fetch(
    `${apiBase}/suppliers/${supplierId}/reconciliation`,
    { credentials: 'include' },
  );
  if (!response.ok) return null;
  return toObject<SupplierAktSverkaResponse>(await readJson(response));
}
