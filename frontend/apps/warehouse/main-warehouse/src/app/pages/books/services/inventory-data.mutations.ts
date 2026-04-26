import type {
  CreateInventoryBatchInput,
  UpdateVariantPricesInput,
} from './inventory-data.types';
import { apiBase } from './inventory-data.shared';

export type VariantHardDeleteCheck = {
  canDelete: boolean;
  totalStock: number;
  incomingCount: number;
  references: Array<{ table: string; column: string; count: number }>;
  reasons: string[];
};

export async function createInventoryBatchEntry(
  input: CreateInventoryBatchInput,
): Promise<boolean> {
  const response = await fetch(`${apiBase()}/inventory-batches`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(input),
  });
  return response.ok;
}

export async function updateVariantPrices(
  input: UpdateVariantPricesInput,
): Promise<boolean> {
  const response = await fetch(`${apiBase()}/book-variants/${input.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      retailPrice: input.retailPrice,
      averagePrice: input.averagePrice,
      wholesalePrice: input.wholesalePrice,
      price: input.retailPrice,
    }),
  });
  return response.ok;
}

export async function deleteInventoryVariant(id: number): Promise<boolean> {
  const response = await fetch(`${apiBase()}/book-variants/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return response.ok;
}

export async function checkVariantHardDelete(
  id: number,
): Promise<VariantHardDeleteCheck | null> {
  const response = await fetch(`${apiBase()}/book-variants/${id}/hard-delete-check`, {
    credentials: 'include',
  });
  if (!response.ok) return null;
  return response.json().catch(() => null);
}

export async function hardDeleteInventoryVariant(id: number): Promise<boolean> {
  const response = await fetch(`${apiBase()}/book-variants/${id}/hard-delete`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return response.ok;
}

export async function updateInventoryBook(
  id: number,
  payload: { title: string; description?: string },
): Promise<boolean> {
  const response = await fetch(`${apiBase()}/books/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return response.ok;
}

export async function updateInventoryVariant(
  id: number,
  payload: Record<string, unknown>,
): Promise<boolean> {
  const response = await fetch(`${apiBase()}/book-variants/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return response.ok;
}

export async function updateVariantHideFromWebApp(
  id: number,
  hideFromWebApp: boolean,
): Promise<boolean> {
  const response = await fetch(`${apiBase()}/book-variants/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ hideFromWebApp }),
  });
  return response.ok;
}
