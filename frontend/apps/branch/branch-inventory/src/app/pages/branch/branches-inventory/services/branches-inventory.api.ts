import type {
  BookPayload,
  BranchInventoryItem,
  CategoryPayload,
  InventoryBranchPayload,
  VariantPayload,
} from '../types';

export function gatewayApiBase() {
  return (
    import.meta.env.VITE_GATEWAY_API_URL ?? 'http://localhost:9000/api'
  ).replace(/\/$/, '');
}

export async function readJson(response: Response) {
  return response.json().catch(() => null);
}

export async function fetchBranchMe() {
  const response = await fetch(`${gatewayApiBase()}/branch/me`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error("Fillial ma'lumotini yuklab bo'lmadi");
  }

  return (await readJson(response).catch(() => null)) as InventoryBranchPayload | null;
}

export async function fetchBranchInventory() {
  const response = await fetch(`${gatewayApiBase()}/branch/inventory`, {
    credentials: 'include',
  });

  if (!response.ok) {
    throw new Error("Inventarni yuklab bo'lmadi");
  }

  const payload = (await readJson(response).catch(() => null)) as unknown;
  return Array.isArray(payload) ? (payload as BranchInventoryItem[]) : [];
}

export async function fetchBookVariantById(bookVariantId: number) {
  const response = await fetch(`${gatewayApiBase()}/book-variants/${bookVariantId}`, {
    credentials: 'include',
  });

  if (!response.ok) {
    return null;
  }

  return (await readJson(response).catch(() => null)) as VariantPayload | null;
}

export async function fetchBookById(bookId: number) {
  const response = await fetch(`${gatewayApiBase()}/books/${bookId}`, {
    credentials: 'include',
  });

  if (!response.ok) {
    return null;
  }

  return (await readJson(response).catch(() => null)) as BookPayload | null;
}

export async function fetchCategories() {
  const response = await fetch(`${gatewayApiBase()}/categories`, {
    credentials: 'include',
  });

  if (!response.ok) {
    return [];
  }

  const payload = (await readJson(response).catch(() => null)) as unknown;

  if (!Array.isArray(payload)) {
    return [];
  }

  return payload as CategoryPayload[];
}
