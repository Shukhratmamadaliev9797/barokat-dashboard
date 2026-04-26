import type {
  ClientHardDeleteResult,
  ClientItem,
  CreateClientPayload,
  UpdateClientPayload,
} from '../clients.api.types';
import {
  type AnyClientRecord,
  clientApiCandidates,
  readJson,
  toObject,
} from '../clients.api.shared';
import {
  mapClient,
  parseApiErrorMessage,
  parseDeleteError,
} from './clients.core.mappers';
import type { ClientMutationResult } from './clients.core.types';

export async function createClient(
  apiBase: string,
  payload: CreateClientPayload,
): Promise<ClientItem | null> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      return mapClient(
        (toObject<AnyClientRecord>(await readJson(response)) ?? {}) as AnyClientRecord,
      );
    } catch {
      continue;
    }
  }
  return null;
}

export async function updateClient(
  apiBase: string,
  clientId: number,
  payload: UpdateClientPayload,
): Promise<ClientItem | null> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients/${clientId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      return mapClient(
        (toObject<AnyClientRecord>(await readJson(response)) ?? {}) as AnyClientRecord,
      );
    } catch {
      continue;
    }
  }
  return null;
}

export async function createClientWithResult(
  apiBase: string,
  payload: CreateClientPayload,
): Promise<ClientMutationResult> {
  const fallback = 'Xaridorni saqlashda xatolik yuz berdi';
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const body = await readJson(response);
      if (!response.ok) {
        if (response.status === 404) continue;
        return { ok: false, message: parseApiErrorMessage(body, fallback) };
      }
      const item = mapClient((toObject<AnyClientRecord>(body) ?? {}) as AnyClientRecord);
      if (!item) return { ok: false, message: fallback };
      return { ok: true, item };
    } catch {
      continue;
    }
  }
  return { ok: false, message: fallback };
}

export async function updateClientWithResult(
  apiBase: string,
  clientId: number,
  payload: UpdateClientPayload,
): Promise<ClientMutationResult> {
  const fallback = "Xaridorni yangilashda xatolik yuz berdi";
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients/${clientId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const body = await readJson(response);
      if (!response.ok) {
        if (response.status === 404) continue;
        return { ok: false, message: parseApiErrorMessage(body, fallback) };
      }
      const item = mapClient((toObject<AnyClientRecord>(body) ?? {}) as AnyClientRecord);
      if (!item) return { ok: false, message: fallback };
      return { ok: true, item };
    } catch {
      continue;
    }
  }
  return { ok: false, message: fallback };
}

export async function hardDeleteClient(
  apiBase: string,
  clientId: number,
): Promise<ClientHardDeleteResult> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients/${clientId}/hard-delete`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (response.ok) return { ok: true, reasons: [] };

      const payload = await readJson(response);
      if (response.status === 404) continue;
      const error = parseDeleteError(payload);
      return {
        ok: false,
        reasons: error.reasons,
        message: error.message ?? "Xaridorni o'chirib bo'lmadi",
      };
    } catch {
      continue;
    }
  }
  return { ok: false, reasons: [], message: "Xaridorni o'chirib bo'lmadi" };
}

