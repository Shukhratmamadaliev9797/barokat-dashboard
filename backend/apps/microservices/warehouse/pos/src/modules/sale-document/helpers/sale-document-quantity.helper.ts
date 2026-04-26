import type { DataSource } from 'typeorm';

export async function resolveSaleTotalQuantityMap(params: {
  dataSource: DataSource;
  saleDocumentIds: number[];
}): Promise<Map<number, number>> {
  const { dataSource, saleDocumentIds } = params;
  const uniqueIds = [...new Set(saleDocumentIds)].filter(
    (id) => Number.isInteger(id) && id > 0,
  );
  const result = new Map<number, number>();
  if (uniqueIds.length === 0) {
    return result;
  }

  const placeholders = uniqueIds.map((_, index) => `$${index + 1}`).join(', ');
  const rows = await dataSource.manager.query<
    Array<{ saleDocumentId: number | string; qty: string | number }>
  >(
    `
      SELECT
        sale_document_id AS "saleDocumentId",
        COALESCE(SUM(quantity), 0) AS qty
      FROM sale_document_line
      WHERE "isActive" = true
        AND sale_document_id IN (${placeholders})
      GROUP BY sale_document_id
      `,
    uniqueIds,
  );
  for (const row of rows) {
    const saleDocumentId = Number(row.saleDocumentId);
    if (!Number.isInteger(saleDocumentId) || saleDocumentId <= 0) {
      continue;
    }
    result.set(saleDocumentId, Number(row.qty ?? 0));
  }
  return result;
}
