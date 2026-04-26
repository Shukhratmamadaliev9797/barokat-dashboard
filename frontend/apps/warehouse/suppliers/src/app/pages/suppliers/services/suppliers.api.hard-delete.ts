import { readJson } from './suppliers.api.shared';
import type {
  AnyRecord,
  SupplierHardDeleteCheckResponse,
  SupplierHardDeleteResult,
} from './suppliers.api.types';
import { parseDeleteError } from './suppliers.api.mappers';

export async function fetchSupplierHardDeleteCheck(
  apiBase: string,
  supplierId: number,
): Promise<SupplierHardDeleteCheckResponse | null> {
  const response = await fetch(
    `${apiBase}/suppliers/${supplierId}/hard-delete-check`,
    {
      credentials: 'include',
    },
  );
  if (!response.ok) return null;

  const payload = (await readJson(response)) as AnyRecord | null;
  const referencesRaw = Array.isArray(payload?.references) ? payload.references : [];
  const positiveBalancesRaw = Array.isArray(payload?.positiveBalances)
    ? payload.positiveBalances
    : [];
  const reasonsRaw = Array.isArray(payload?.reasons) ? payload.reasons : [];

  return {
    canDelete: Boolean(payload?.canDelete),
    references: referencesRaw
      .map((item) => ({
        table: String((item as AnyRecord)?.table ?? '').trim(),
        column: String((item as AnyRecord)?.column ?? '').trim(),
        count: Number((item as AnyRecord)?.count ?? 0),
      }))
      .filter((item) => item.table && item.column && item.count > 0),
    positiveBalances: positiveBalancesRaw
      .map((item) => ({
        currency: String((item as AnyRecord)?.currency ?? 'UZS').toUpperCase(),
        balance: Number((item as AnyRecord)?.balance ?? 0),
      }))
      .filter((item) => Number.isFinite(item.balance) && item.balance > 0),
    reasons: reasonsRaw
      .map((value) => String(value ?? '').trim())
      .filter((value) => value.length > 0),
  };
}

export async function hardDeleteSupplier(
  apiBase: string,
  supplierId: number,
): Promise<SupplierHardDeleteResult> {
  const response = await fetch(`${apiBase}/suppliers/${supplierId}/hard-delete`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (response.ok) return { ok: true, reasons: [] };
  const payload = await readJson(response);
  const error = parseDeleteError(payload);
  return {
    ok: false,
    reasons: error.reasons,
    message: error.message ?? "Ta'minotchini o'chirib bo'lmadi",
  };
}
