import { MAIN_WAREHOUSE_API_DEFAULT_URL } from '../data';
import type { CreatedResource } from '../types/inventory-add-book.types';

const CYRILLIC_TO_LATIN_MAP: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'j',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'x',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'sh',
  ъ: '',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
  қ: 'q',
  ғ: "g'",
  ҳ: 'h',
  ў: "o'",
};

export function parseMoney(formattedValue: string) {
  return Number(formattedValue.replace(/\./g, '').replace(/[^\d]/g, ''));
}

export function normalizeApiBaseUrl() {
  return (
    import.meta.env.VITE_MAIN_WAREHOUSE_API_URL ??
    import.meta.env.VITE_GATEWAY_API_URL ??
    import.meta.env.VITE_ROOT_API_URL ??
    MAIN_WAREHOUSE_API_DEFAULT_URL
  ).replace(/\/$/, '');
}

export async function rollbackCreatedResources(
  apiBase: string,
  resources: CreatedResource[],
): Promise<void> {
  const queue = [...resources].reverse();
  await Promise.allSettled(
    queue.map((resource) =>
      fetch(`${apiBase}${resource.endpoint}/${resource.id}`, {
        method: 'DELETE',
        credentials: 'include',
      }),
    ),
  );
}

export async function readJsonSafe(response: Response) {
  return response.json().catch(() => null);
}

export function parseList<T>(payload: unknown): T[] {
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

export function parseObject<T>(payload: unknown): T | null {
  if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
    if ('data' in payload && payload.data && typeof payload.data === 'object') {
      return payload.data as T;
    }
    return payload as T;
  }
  return null;
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function normalizeBookTitleForIdentity(value: string) {
  const normalizedSource = String(value ?? '')
    .toLowerCase()
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/o‘|o'|oʻ|oʼ/g, "o'")
    .replace(/g‘|g'|gʻ|gʼ/g, "g'");

  let transliterated = '';
  for (const char of normalizedSource) {
    transliterated += CYRILLIC_TO_LATIN_MAP[char] ?? char;
  }

  return transliterated
    .replace(/[^a-z0-9'\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
