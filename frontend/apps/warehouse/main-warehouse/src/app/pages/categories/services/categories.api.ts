import { normalizeApiBaseUrl, parseList } from '../../books/create/utils/inventory-add-book.shared';
import { loadInventoryRows } from '../../books/services/inventory-data.api';
import { mapCategoryRows } from './categories.mapper';
import type { CategoryApiRow, CategoryRow } from '../types/categories.types';

export async function readErrorMessage(response: Response) {
  const payload = (await response.json().catch(() => null)) as {
    message?: string | string[];
  } | null;
  if (!payload?.message) return 'Amalda xatolik yuz berdi';
  return Array.isArray(payload.message)
    ? (payload.message[0] ?? 'Amalda xatolik yuz berdi')
    : payload.message;
}

export async function fetchCategoryRows(): Promise<CategoryRow[]> {
  const [categoriesResponse, bookRows, productRows] = await Promise.all([
    fetch(`${normalizeApiBaseUrl()}/categories`, { credentials: 'include' }),
    loadInventoryRows('book'),
    loadInventoryRows('product'),
  ]);
  const payload = categoriesResponse.ok
    ? await categoriesResponse.json().catch(() => null)
    : null;
  const categories = parseList<CategoryApiRow>(payload);
  return mapCategoryRows(categories, bookRows, productRows);
}

export async function patchCategory(id: number, body: Record<string, unknown>) {
  return fetch(`${normalizeApiBaseUrl()}/categories/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });
}

export async function createCategory(body: Record<string, unknown>) {
  return fetch(`${normalizeApiBaseUrl()}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(body),
  });
}

export async function deleteCategoryById(id: number) {
  return fetch(`${normalizeApiBaseUrl()}/categories/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
}

export async function checkCategoryHardDelete(id: number) {
  return fetch(`${normalizeApiBaseUrl()}/categories/${id}/hard-delete-check`, {
    credentials: 'include',
  });
}

export async function hardDeleteCategory(id: number) {
  return fetch(`${normalizeApiBaseUrl()}/categories/${id}/hard-delete`, {
    method: 'DELETE',
    credentials: 'include',
  });
}
