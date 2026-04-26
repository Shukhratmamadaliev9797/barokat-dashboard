import type { SupplierOption } from '../types/inventory-add-book.types';
import {
  parseList,
  parseObject,
  readJsonSafe,
} from '../utils/inventory-add-book.shared';

export async function createBookVariant(
  apiBase: string,
  payload: Record<string, unknown>,
): Promise<number> {
  const variantResponse = await fetch(`${apiBase}/book-variants`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  if (!variantResponse.ok) throw new Error('Book variant yaratishda xatolik');
  const createdVariant = parseObject<{ id: number }>(
    await readJsonSafe(variantResponse),
  );
  if (!createdVariant?.id) throw new Error('Book variant yaratishda xatolik');
  return Number(createdVariant.id);
}

export async function uploadBookVariantImage(
  apiBase: string,
  input: { bookId: number; files: File[] },
): Promise<string[]> {
  if (!Array.isArray(input.files) || input.files.length === 0) return [];

  const formData = new FormData();
  formData.set('bookId', String(input.bookId));
  input.files.forEach((file) => formData.append('images', file));

  const response = await fetch(`${apiBase}/book-variants/upload-image`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });
  if (!response.ok) return [];

  const created = parseObject<{ imageUrls?: string[] }>(
    await readJsonSafe(response),
  );
  return Array.isArray(created?.imageUrls)
    ? created.imageUrls
        .map((value) => String(value ?? '').trim())
        .filter(Boolean)
    : [];
}

export async function createInventoryBatch(
  apiBase: string,
  payload: Record<string, unknown>,
): Promise<void> {
  const batchResponse = await fetch(`${apiBase}/inventory-batches`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  if (!batchResponse.ok) throw new Error('Partiya yaratishda xatolik');
}

export async function fetchSuppliers(
  apiBase: string,
): Promise<SupplierOption[]> {
  const response = await fetch(`${apiBase}/suppliers`, {
    credentials: 'include',
  });
  if (!response.ok) return [];

  const source = parseList<Record<string, unknown>>(
    await readJsonSafe(response),
  );
  const mapped = source.map((item): SupplierOption | null => {
    const id = Number(item.id);
    const name = typeof item.name === 'string' ? item.name.trim() : '';
    if (!id || !name) return null;

    return {
      id,
      name,
      telephone: item.telephone ? String(item.telephone) : undefined,
      address: item.address ? String(item.address) : undefined,
    };
  });

  return mapped.filter((item): item is SupplierOption => item !== null);
}

export async function createSupplierOption(
  apiBase: string,
  payload: { name: string; telephone?: string; address?: string },
): Promise<SupplierOption | null> {
  const response = await fetch(`${apiBase}/suppliers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  if (!response.ok) return null;

  const result = parseObject<SupplierOption>(await readJsonSafe(response));
  return result?.id ? result : null;
}
