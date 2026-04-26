import { normalizeApiBaseUrl } from '../services/inventory-add-book.api';

export type AuthorOption = { id: number; name: string };

export async function readErrorMessage(
  t: (key: string) => string,
  response: Response,
) {
  const fallback = t('common.error');
  const payload = (await response.json().catch(() => null)) as {
    message?: string | string[];
  } | null;
  if (!payload?.message) return fallback;
  return Array.isArray(payload.message) ? (payload.message[0] ?? fallback) : payload.message;
}

export async function loadAuthors() {
  const response = await fetch(`${normalizeApiBaseUrl()}/authors`, {
    credentials: 'include',
  });
  if (!response.ok) return [] as AuthorOption[];
  const payload = await response.json().catch(() => []);
  const source = Array.isArray(payload)
    ? payload
    : payload &&
        typeof payload === 'object' &&
        Array.isArray((payload as { data?: unknown }).data)
      ? (payload as { data: unknown[] }).data
      : [];
  return source
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const id = Number((item as { id?: unknown }).id);
      const name = String((item as { name?: unknown }).name ?? '').trim();
      return !id || !name ? null : { id, name };
    })
    .filter((item): item is AuthorOption => Boolean(item));
}

export async function createAuthor(input: {
  t: (key: string) => string;
  name: string;
  imageFile: File | null;
  description?: string;
}) {
  const apiBase = normalizeApiBaseUrl();
  let uploadedImageUrl: string | undefined;
  if (input.imageFile) {
    const formData = new FormData();
    formData.set('authorName', input.name);
    formData.set('image', input.imageFile);
    const uploadResponse = await fetch(`${apiBase}/authors/upload-image`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    });
    if (!uploadResponse.ok) {
      return { error: await readErrorMessage(input.t, uploadResponse) };
    }
    const uploadPayload = (await uploadResponse
      .json()
      .catch(() => null)) as { imageUrl?: string } | null;
    uploadedImageUrl = String(uploadPayload?.imageUrl ?? '').trim() || undefined;
  }
  const response = await fetch(`${apiBase}/authors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      name: input.name,
      imageUrl: uploadedImageUrl,
      description: input.description?.trim() || undefined,
    }),
  });
  if (!response.ok) {
    return { error: await readErrorMessage(input.t, response) };
  }
  const payload = (await response.json().catch(() => null)) as {
    id?: number;
    name?: string;
  } | null;
  return {
    id: Number(payload?.id ?? 0),
    name: String(payload?.name ?? input.name).trim() || input.name,
  };
}

export async function deleteAuthorById(authorId: number) {
  const response = await fetch(`${normalizeApiBaseUrl()}/authors/${authorId}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return response.ok;
}
