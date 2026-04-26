import type {
  BasicOption,
  CreateBookExtra,
  CreatedResource,
} from '../types/inventory-add-book.types';
import {
  normalizeBookTitleForIdentity,
  parseList,
  parseObject,
  readJsonSafe,
  slugify,
} from '../utils/inventory-add-book.shared';

export async function ensureSimpleOptionId(
  apiBase: string,
  endpoint: string,
  name: string | undefined,
  createPayload: (input: string) => Record<string, unknown>,
  createdResources?: CreatedResource[],
  options?: { caseSensitive?: boolean },
): Promise<number | undefined> {
  const normalized = name?.trim();
  if (!normalized) return undefined;
  const caseSensitive = options?.caseSensitive ?? false;

  const listResponse = await fetch(`${apiBase}${endpoint}`, {
    credentials: 'include',
  });
  const listPayload = await readJsonSafe(listResponse);
  const listOptions = parseList<BasicOption>(listPayload);
  const existing = listOptions.find(
    (item) =>
      caseSensitive
        ? item.name?.trim() === normalized
        : item.name?.trim().toLowerCase() === normalized.toLowerCase(),
  );
  if (existing?.id) return Number(existing.id);

  const createResponse = await fetch(`${apiBase}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(createPayload(normalized)),
  });
  if (!createResponse.ok) return undefined;

  const created = parseObject<BasicOption>(await readJsonSafe(createResponse));
  if (!created?.id) return undefined;

  const createdId = Number(created.id);
  createdResources?.push({ endpoint, id: createdId });
  return createdId;
}

export async function createOrResolveBook(
  apiBase: string,
  title: string,
  description?: string,
  itemType: 'book' | 'product' = 'book',
  extra?: CreateBookExtra,
  createdResources?: CreatedResource[],
): Promise<number> {
  const listResponse = await fetch(`${apiBase}/books`, {
    credentials: 'include',
  });
  const books = parseList<{ id: number; title?: string; itemType?: string }>(
    await readJsonSafe(listResponse),
  );
  const normalizedTitle = normalizeBookTitleForIdentity(title);

  const existing = books.find(
    (book) =>
      normalizeBookTitleForIdentity(book.title ?? '') === normalizedTitle &&
      String(book.itemType ?? 'book') === itemType,
  );
  if (existing?.id) return Number(existing.id);

  const createResponse = await fetch(`${apiBase}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      title,
      slug: slugify(title) || 'book',
      description,
      itemType,
      marking: extra?.marking?.trim() || undefined,
      unit: extra?.unit,
      productName: extra?.productName?.trim() || undefined,
    }),
  });

  if (createResponse.ok) {
    const createdBook = parseObject<{ id: number }>(
      await readJsonSafe(createResponse),
    );
    if (createdBook?.id) {
      const createdId = Number(createdBook.id);
      createdResources?.push({ endpoint: '/books', id: createdId });
      return createdId;
    }
  }

  const latestListResponse = await fetch(`${apiBase}/books`, {
    credentials: 'include',
  });
  const latestBooks = parseList<{ id: number; title?: string; itemType?: string }>(
    await readJsonSafe(latestListResponse),
  );
  const matched = latestBooks.find(
    (book) =>
      normalizeBookTitleForIdentity(book.title ?? '') === normalizedTitle &&
      String(book.itemType ?? 'book') === itemType,
  );
  if (!matched?.id) throw new Error('Book yaratib bo`lmadi');

  return Number(matched.id);
}
