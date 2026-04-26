import type { DataSource } from 'typeorm';

export async function appendCustomerNames(
  dataSource: DataSource,
  customerIdList: number[],
  result: Map<string, string>,
): Promise<void> {
  if (customerIdList.length === 0) return;

  const customerTable = await resolveCustomerTableName(dataSource);
  const placeholders = customerIdList.map((_, index) => `$${index + 1}`).join(', ');
  const customerRows = await dataSource.manager.query<
    Array<{ id: number | string; name: string | null }>
  >(
    `
    SELECT id, name
    FROM ${customerTable}
    WHERE id IN (${placeholders})
    `,
    customerIdList,
  );
  for (const row of customerRows) {
    const id = Number(row.id);
    const name = String(row.name ?? '').trim();
    if (!Number.isInteger(id) || id <= 0 || !name) continue;
    result.set(`customer:${id}`, name);
  }
}

export async function appendSupplierNames(
  dataSource: DataSource,
  supplierIdList: number[],
  result: Map<string, string>,
): Promise<void> {
  if (supplierIdList.length === 0) return;

  const placeholders = supplierIdList.map((_, index) => `$${index + 1}`).join(', ');
  const supplierRows = await dataSource.manager.query<
    Array<{ id: number | string; name: string | null }>
  >(
    `
    SELECT id, name
    FROM supplier
    WHERE id IN (${placeholders})
    `,
    supplierIdList,
  );
  for (const row of supplierRows) {
    const id = Number(row.id);
    const name = String(row.name ?? '').trim();
    if (!Number.isInteger(id) || id <= 0 || !name) continue;
    result.set(`supplier:${id}`, name);
  }
}

async function resolveCustomerTableName(
  dataSource: DataSource,
): Promise<'client' | 'customer'> {
  const rows = await dataSource.manager.query<
    Array<{ client: string | null; customer: string | null }>
  >(
    `
    SELECT
      to_regclass('public.client')::text AS client,
      to_regclass('public.customer')::text AS customer
    `,
  );
  const schema = rows[0];
  if (schema?.client) return 'client';
  if (schema?.customer) return 'customer';
  return 'client';
}
