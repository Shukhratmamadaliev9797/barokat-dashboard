import { toNumber } from './suppliers.api.shared';
import type { AnyRecord, SupplierItem } from './suppliers.api.types';

export function mapSupplier(item: Record<string, unknown>): SupplierItem | null {
  if (!item?.id || !item?.name) return null;

  return {
    id: Number(item.id),
    name: String(item.name).trim(),
    telephone: item.telephone ? String(item.telephone) : null,
    telephone2: item.telephone2 ? String(item.telephone2) : null,
    address: item.address ? String(item.address) : null,
    term: item.term ? String(item.term) : null,
    balances: {
      uzs: toNumber((item.balances as AnyRecord | undefined)?.uzs),
      usd: toNumber((item.balances as AnyRecord | undefined)?.usd),
      card: toNumber((item.balances as AnyRecord | undefined)?.card),
    },
  };
}

export function parseDeleteError(payload: unknown): {
  reasons: string[];
  message?: string;
} {
  const row =
    payload && typeof payload === 'object' && !Array.isArray(payload)
      ? (payload as AnyRecord)
      : {};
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
