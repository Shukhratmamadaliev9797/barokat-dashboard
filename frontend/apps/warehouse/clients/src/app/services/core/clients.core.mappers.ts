import type {
  ClientHardDeleteCheckResponse,
  ClientItem,
} from '../clients.api.types';
import { type AnyClientRecord } from '../clients.api.shared';

export function mapClient(item: AnyClientRecord): ClientItem | null {
  if (!item.id) return null;
  const assignedUserIdRaw = item.assignedUserId ?? item.assigned_user_id;
  const assignedUserNameRaw = item.assignedUserName ?? item.assigned_user_name;
  return {
    id: Number(item.id),
    name: String(item.name ?? '').trim(),
    surname: String(item.surname ?? '').trim(),
    telephone: item.telephone ? String(item.telephone) : null,
    telephone2: item.telephone2 ? String(item.telephone2) : null,
    address: item.address ? String(item.address) : null,
    assignedUserId: assignedUserIdRaw ? Number(assignedUserIdRaw) : null,
    assignedUserName: assignedUserNameRaw ? String(assignedUserNameRaw) : null,
    balances: {
      uzs: Number((item.balances as AnyClientRecord | undefined)?.uzs ?? 0),
      usd: Number((item.balances as AnyClientRecord | undefined)?.usd ?? 0),
      card: Number((item.balances as AnyClientRecord | undefined)?.card ?? 0),
    },
  };
}

export function toRecord(payload: unknown): AnyClientRecord {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return {};
  }
  const obj = payload as AnyClientRecord;
  const data = obj.data;
  if (data && typeof data === 'object' && !Array.isArray(data)) {
    return data as AnyClientRecord;
  }
  return obj;
}

export function mapHardDeleteCheck(payload: unknown): ClientHardDeleteCheckResponse {
  const row = toRecord(payload);
  const referencesRaw = Array.isArray(row.references) ? row.references : [];
  const positiveBalancesRaw = Array.isArray(row.positiveBalances)
    ? row.positiveBalances
    : [];
  const reasonsRaw = Array.isArray(row.reasons) ? row.reasons : [];

  return {
    canDelete: Boolean(row.canDelete),
    references: referencesRaw
      .map((item) => ({
        table: String((item as AnyClientRecord)?.table ?? '').trim(),
        column: String((item as AnyClientRecord)?.column ?? '').trim(),
        count: Number((item as AnyClientRecord)?.count ?? 0),
      }))
      .filter((item) => item.table && item.column && item.count > 0),
    saleDocumentsCount: Number(row.saleDocumentsCount ?? 0),
    positiveBalances: positiveBalancesRaw
      .map((item) => ({
        currency: String((item as AnyClientRecord)?.currency ?? 'UZS').toUpperCase(),
        balance: Number((item as AnyClientRecord)?.balance ?? 0),
      }))
      .filter((item) => Number.isFinite(item.balance) && item.balance > 0),
    reasons: reasonsRaw
      .map((value) => String(value ?? '').trim())
      .filter((value) => value.length > 0),
  };
}

export function parseDeleteError(
  payload: unknown,
): { reasons: string[]; message?: string } {
  const row = toRecord(payload);
  const reasonsRaw = Array.isArray(row.reasons) ? row.reasons : [];
  const reasons = reasonsRaw
    .map((value) => String(value ?? '').trim())
    .filter((value) => value.length > 0);

  const messageRaw = row.message;
  const message = Array.isArray(messageRaw)
    ? String(messageRaw[0] ?? '').trim()
    : String(messageRaw ?? '').trim();
  return { reasons, message: message || undefined };
}

export function parseApiErrorMessage(payload: unknown, fallback: string): string {
  const row = toRecord(payload);
  const raw = row.message;
  if (Array.isArray(raw)) {
    const first = String(raw[0] ?? '').trim();
    return first || fallback;
  }
  if (typeof raw === 'string' && raw.trim()) return raw.trim();
  const errorRaw = row.error;
  if (typeof errorRaw === 'string' && errorRaw.trim()) return errorRaw.trim();
  return fallback;
}

