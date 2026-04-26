import type { ClientHardDeleteCheckResponse, ClientItem } from '../clients.api.types';
import {
  type AnyClientRecord,
  clientApiCandidates,
  readJson,
  toArray,
  toObject,
} from '../clients.api.shared';
import { hydrateAssignedWorkerNames } from '../clients.api.workers';
import { mapClient, mapHardDeleteCheck } from './clients.core.mappers';

export async function fetchClientsList(
  apiBase: string,
  options?: { strict?: boolean },
): Promise<ClientItem[]> {
  const strict = options?.strict === true;
  let lastError: Error | null = null;
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients`, { credentials: 'include' });
      if (!response.ok) {
        if (response.status === 404) continue;
        if (strict) {
          throw new Error(`Xaridorlar ro'yxatini yuklab bo'lmadi (${response.status})`);
        }
        return [];
      }

      const mapped = toArray<AnyClientRecord>(await readJson(response))
        .map(mapClient)
        .filter((item): item is ClientItem => Boolean(item));
      return await hydrateAssignedWorkerNames(mapped);
    } catch (error) {
      if (error instanceof Error) {
        lastError = error;
      } else {
        lastError = new Error("Xaridorlar ro'yxatini yuklab bo'lmadi");
      }
      continue;
    }
  }
  if (strict) {
    throw (lastError ?? new Error("Xaridorlar ro'yxatini yuklab bo'lmadi"));
  }
  return [];
}

export async function fetchClientById(
  apiBase: string,
  clientId: number,
): Promise<ClientItem | null> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients/${clientId}`, {
        credentials: 'include',
      });
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      const mapped = mapClient(
        (toObject<AnyClientRecord>(await readJson(response)) ?? {}) as AnyClientRecord,
      );
      if (!mapped) return null;
      const hydrated = await hydrateAssignedWorkerNames([mapped]);
      return hydrated[0] ?? mapped;
    } catch {
      continue;
    }
  }
  return null;
}

export async function fetchClientHardDeleteCheck(
  apiBase: string,
  clientId: number,
): Promise<ClientHardDeleteCheckResponse | null> {
  for (const base of clientApiCandidates(apiBase)) {
    try {
      const response = await fetch(`${base}/clients/${clientId}/hard-delete-check`, {
        credentials: 'include',
      });
      if (!response.ok) {
        if (response.status === 404) continue;
        return null;
      }
      return mapHardDeleteCheck(await readJson(response));
    } catch {
      continue;
    }
  }
  return null;
}
