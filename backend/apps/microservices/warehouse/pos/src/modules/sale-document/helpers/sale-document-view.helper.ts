import type { DataSource } from 'typeorm';
import type { WorkersUserClientService } from '../../workers-client/services/workers-user-client.service';
import {
  appendCustomerNames as appendCustomerNamesByParty,
  appendSupplierNames as appendSupplierNamesByParty,
} from './sale-document-view-party.helper';

export async function resolveSellerNameMap(params: {
  dataSource: DataSource;
  workersUsers: WorkersUserClientService;
  sellerIds: number[];
}): Promise<Map<number, string>> {
  const { dataSource, workersUsers, sellerIds } = params;
  const uniqueIds = [...new Set(sellerIds)].filter(
    (id) => Number.isInteger(id) && id > 0,
  );
  if (uniqueIds.length === 0) {
    return new Map<number, string>();
  }

  const result = new Map<number, string>();
  const placeholders = uniqueIds.map((_, index) => `$${index + 1}`).join(', ');
  const localRows = await dataSource.manager.query<
    Array<{ id: number | string; displayName: string | null }>
  >(
    `
      SELECT
        id,
        COALESCE(
          NULLIF(TRIM(CONCAT_WS(' ', name, surname)), ''),
          NULLIF(TRIM(username), ''),
          CONCAT('#', id::text)
        ) AS "displayName"
      FROM "user"
      WHERE id IN (${placeholders})
      `,
    uniqueIds,
  );
  for (const row of localRows) {
    const id = Number(row.id);
    const displayName = String(row.displayName ?? '').trim();
    if (!Number.isInteger(id) || id <= 0 || !displayName) {
      continue;
    }
    result.set(id, displayName);
  }

  const missingIds = uniqueIds.filter((id) => !result.has(id));
  if (missingIds.length === 0) {
    return result;
  }

  const settled = await Promise.all(
    missingIds.map(async (id) => {
      try {
        const user = await workersUsers.findActiveUserById(id);
        if (!user?.username) {
          return null;
        }
        return [id, user.username] as const;
      } catch {
        return null;
      }
    }),
  );
  for (const item of settled) {
    if (!item) {
      continue;
    }
    result.set(item[0], item[1]);
  }

  return result;
}

export async function resolvePartyNameMap(params: {
  dataSource: DataSource;
  workersUsers: WorkersUserClientService;
  rows: Array<{ partyType?: string | null; partyId?: number | null }>;
}): Promise<Map<string, string>> {
  const { dataSource, workersUsers, rows } = params;
  const customerIds = new Set<number>();
  const supplierIds = new Set<number>();
  const employeeIds = new Set<number>();

  for (const row of rows) {
    const partyType = String(row.partyType ?? 'none');
    const partyId = Number(row.partyId ?? 0);
    if (!Number.isInteger(partyId) || partyId <= 0) {
      continue;
    }
    if (partyType === 'customer') {
      customerIds.add(partyId);
    }
    if (partyType === 'supplier') {
      supplierIds.add(partyId);
    }
    if (partyType === 'employee') {
      employeeIds.add(partyId);
    }
  }

  const result = new Map<string, string>();
  await appendCustomerNames(dataSource, [...customerIds], result);
  await appendSupplierNames(dataSource, [...supplierIds], result);

  const employeeIdList = [...employeeIds];
  if (employeeIdList.length > 0) {
    const employeeNameMap = await resolveSellerNameMap({
      dataSource,
      workersUsers,
      sellerIds: employeeIdList,
    });
    for (const [id, name] of employeeNameMap.entries()) {
      result.set(`employee:${id}`, name);
    }
  }

  return result;
}

async function appendCustomerNames(
  dataSource: DataSource,
  customerIdList: number[],
  result: Map<string, string>,
): Promise<void> {
  return appendCustomerNamesByParty(dataSource, customerIdList, result);
}

async function appendSupplierNames(
  dataSource: DataSource,
  supplierIdList: number[],
  result: Map<string, string>,
): Promise<void> {
  return appendSupplierNamesByParty(dataSource, supplierIdList, result);
}
