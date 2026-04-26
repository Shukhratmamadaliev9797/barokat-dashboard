import type { SupplierOption } from './supplier-returns.api.types';
import { parseList, supplierApiBase } from './supplier-returns.api.helpers';

export async function fetchSupplierOptions(): Promise<SupplierOption[]> {
  const response = await fetch(`${supplierApiBase()}/suppliers`, {
    credentials: 'include',
  });
  if (!response.ok) return [];

  const list = parseList<Record<string, unknown>>(
    await response.json().catch(() => null),
  );

  return list
    .map((item) => {
      const id = Number(item.id);
      const name = String(item.name ?? '').trim();
      if (!id || !name) return null;
      return {
        id,
        name,
        telephone:
          item.telephone == null ? null : String(item.telephone).trim() || null,
        address: item.address == null ? null : String(item.address).trim() || null,
      };
    })
    .filter((item): item is SupplierOption => item !== null);
}
