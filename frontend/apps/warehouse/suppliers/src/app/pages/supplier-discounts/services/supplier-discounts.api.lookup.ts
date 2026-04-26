import {
  apiBase,
  gatewayApiBase,
  parseErrorMessage,
  parseList,
} from './supplier-discounts.api.helpers';
import type {
  IncomingLine,
  IncomingOption,
  SupplierOption,
} from './supplier-discounts.api.types';

export async function fetchSupplierOptions(): Promise<SupplierOption[]> {
  const response = await fetch(`${apiBase()}/suppliers`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, "Ta'minotchilar ro'yxatini yuklab bo'lmadi"),
    );
  }
  const list = parseList<Record<string, unknown>>(
    await response.json().catch(() => null),
  );
  return list
    .map((row): SupplierOption | null => {
      const id = Number(row.id ?? 0);
      const name = String(row.name ?? '').trim();
      if (!id || !name) return null;
      const phone = String(
        row.phone ??
          row.telephone ??
          row.phoneNumber ??
          row.mobilePhone ??
          '',
      ).trim();
      const address = String(
        row.address ?? row.location ?? row.locationAddress ?? '',
      ).trim();
      return { id, name, phone: phone || null, address: address || null };
    })
    .filter((item): item is SupplierOption => item !== null);
}

export async function fetchIncomingOptions(
  supplierId: number,
): Promise<IncomingOption[]> {
  const params = new URLSearchParams({
    page: '1',
    limit: '100',
    supplierId: String(supplierId),
  });
  const response = await fetch(
    `${gatewayApiBase()}/purchase-receipts?${params.toString()}`,
    { credentials: 'include' },
  );
  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, "Kirim hujjatlari ro'yxatini yuklab bo'lmadi"),
    );
  }
  const list = parseList<Record<string, unknown>>(
    await response.json().catch(() => null),
  );
  return list
    .map((row) => {
      const id = Number(row.id ?? 0);
      if (!id) return null;
      return {
        id,
        documentNumber: String(row.receiptNumber ?? row.documentNumber ?? `KIR-${id}`),
        receivedAt: String(row.receivedAt ?? row.createdAt ?? ''),
      } satisfies IncomingOption;
    })
    .filter((item): item is IncomingOption => Boolean(item));
}

export async function fetchIncomingLines(receiptId: number): Promise<IncomingLine[]> {
  const gatewayBase = gatewayApiBase();
  const response = await fetch(`${gatewayBase}/purchase-receipts/${receiptId}`, {
    credentials: 'include',
  });
  if (!response.ok) {
    throw new Error(
      await parseErrorMessage(response, "Kirim mahsulotlarini yuklab bo'lmadi"),
    );
  }
  const payload = (await response.json().catch(() => null)) as {
    lines?: Array<Record<string, unknown>>;
  } | null;
  const lines = Array.isArray(payload?.lines) ? payload.lines : [];

  const variantIds = Array.from(
    new Set(
      lines
        .map((row) => Number(row.bookVariantId ?? row.book_variant_id ?? 0))
        .filter((value) => Number.isInteger(value) && value > 0),
    ),
  );

  const variantTitleMap = new Map<number, string>();
  const variantUnitMap = new Map<number, string>();
  await Promise.all(
    variantIds.map(async (variantId) => {
      const variantResponse = await fetch(`${gatewayBase}/book-variants/${variantId}`, {
        credentials: 'include',
      }).catch(() => null);
      if (!variantResponse?.ok) return;
      const variantPayload = (await variantResponse.json().catch(() => null)) as Record<string, unknown> | null;
      const bookId = Number(variantPayload?.bookId ?? variantPayload?.book_id ?? 0);
      if (!bookId) return;
      const bookResponse = await fetch(`${gatewayBase}/books/${bookId}`, {
        credentials: 'include',
      }).catch(() => null);
      if (!bookResponse?.ok) return;
      const bookPayload = (await bookResponse.json().catch(() => null)) as Record<string, unknown> | null;
      const title = String(bookPayload?.productName ?? bookPayload?.product_name ?? bookPayload?.title ?? '').trim();
      const unit = String(bookPayload?.unit ?? '').trim();
      if (title) variantTitleMap.set(variantId, title);
      if (unit) variantUnitMap.set(variantId, unit);
    }),
  );

  return lines.map((row, index) => {
    const quantity = Number(row.quantity ?? row.qty ?? 0);
    const oldPrice = Number(row.supplierPrice ?? row.costPrice ?? row.purchasePrice ?? 0);
    const bookVariantId = Number(row.bookVariantId ?? row.book_variant_id ?? 0);
    const safeQuantity = Number.isFinite(quantity) ? quantity : 0;
    const safeOldPrice = Number.isFinite(oldPrice) ? oldPrice : 0;

    return {
      id: String(row.id ?? `${receiptId}-${index + 1}`),
      bookVariantId: bookVariantId || undefined,
      title:
        String(row.productName ?? row.product_name ?? row.title ?? row.name ?? '').trim() ||
        variantTitleMap.get(bookVariantId) ||
        "Noma'lum mahsulot",
      unit:
        String(row.unit ?? row.measurementUnit ?? '').trim() ||
        variantUnitMap.get(bookVariantId) ||
        'dona',
      quantity: safeQuantity,
      oldPrice: safeOldPrice,
      totalAmount: safeQuantity * safeOldPrice,
    };
  });
}
