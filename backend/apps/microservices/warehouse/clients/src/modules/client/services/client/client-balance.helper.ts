import { Repository } from 'typeorm';
import { Client } from '../../entities/client.entity';
import { AssignedUserRow } from './client.types';

export async function attachBalances(
  repo: Repository<Client>,
  items: Client[],
): Promise<void> {
  const targets = items.filter((item) => item.financialAccountId);
  if (targets.length === 0) {
    await attachAssignedUserNames(repo, items);
    return;
  }

  const accountIds = [
    ...new Set(targets.map((item) => item.financialAccountId!)),
  ];
  const placeholders = accountIds.map((_, idx) => `$${idx + 1}`).join(', ');

  type Row = {
    accountId: number | string;
    currency: string;
    balance: number | string;
  };

  let rows: Row[] = [];
  try {
    rows = await repo.manager.query<Row[]>(
      `
      SELECT
        ft.financial_account_id AS "accountId",
        ft.currency,
        COALESCE(
          SUM(
            CASE
              WHEN ft.direction = 'DEBIT' THEN ft.amount
              WHEN ft.direction = 'CREDIT' THEN -ft.amount
              ELSE 0
            END
          ),
          0
        ) AS balance
      FROM financial_transaction ft
      WHERE ft."isActive" = true
        AND ft.financial_account_id IN (${placeholders})
      GROUP BY ft.financial_account_id, ft.currency
      `,
      accountIds,
    );
  } catch {
    rows = [];
  }

  const byAccount = new Map<
    number,
    { uzs: number; usd: number; card: number }
  >();
  for (const row of rows) {
    const accountId = Number(row.accountId);
    const bucket = byAccount.get(accountId) ?? { uzs: 0, usd: 0, card: 0 };
    const amount = Number(row.balance);
    if (row.currency === 'UZS') bucket.uzs = amount;
    if (row.currency === 'USD') bucket.usd = amount;
    if (row.currency === 'CARD') bucket.card = amount;
    byAccount.set(accountId, bucket);
  }

  for (const item of items) {
    const bucket = item.financialAccountId
      ? byAccount.get(item.financialAccountId)
      : undefined;
    (item as Client & { balanceUzs?: number }).balanceUzs = bucket?.uzs ?? 0;
    (item as Client & { balanceUsd?: number }).balanceUsd = bucket?.usd ?? 0;
    (item as Client & { balanceCard?: number }).balanceCard = bucket?.card ?? 0;
  }

  await attachAssignedUserNames(repo, items);
}

async function attachAssignedUserNames(
  repo: Repository<Client>,
  items: Client[],
): Promise<void> {
  const userIds = [
    ...new Set(
      items
        .map((item) => item.assignedUserId)
        .filter((id): id is number => Boolean(id)),
    ),
  ];
  if (userIds.length === 0) return;

  const rows = await fetchAssignedUserRows(repo, userIds);
  const byId = new Map<number, string>();

  for (const row of rows) {
    const id = Number(row.id);
    const fullName = String(row.fullName ?? '').trim();
    const username = String(row.username ?? '').trim();
    byId.set(id, fullName || username || `#${id}`);
  }

  for (const item of items) {
    (item as Client & { assignedUserName?: string }).assignedUserName =
      item.assignedUserId ? byId.get(item.assignedUserId) : undefined;
  }
}

async function fetchAssignedUserRows(
  repo: Repository<Client>,
  userIds: number[],
): Promise<AssignedUserRow[]> {
  const placeholders = userIds.map((_, idx) => `$${idx + 1}`).join(', ');
  const candidates = [
    `
    SELECT
      u.id AS id,
      TRIM(COALESCE(u.name, '') || ' ' || COALESCE(u.surname, '')) AS "fullName",
      u.username AS username
    FROM "user" u
    WHERE u.id IN (${placeholders})
    `,
    `
    SELECT
      u.id AS id,
      TRIM(COALESCE(u.name, '') || ' ' || COALESCE(u.surname, '')) AS "fullName",
      u.username AS username
    FROM users u
    WHERE u.id IN (${placeholders})
    `,
    `
    SELECT
      u.id AS id,
      TRIM(COALESCE(u.first_name, '') || ' ' || COALESCE(u.last_name, '')) AS "fullName",
      u.username AS username
    FROM users u
    WHERE u.id IN (${placeholders})
    `,
    `
    SELECT
      u.id AS id,
      TRIM(COALESCE(u.first_name, '') || ' ' || COALESCE(u.last_name, '')) AS "fullName",
      u.username AS username
    FROM "user" u
    WHERE u.id IN (${placeholders})
    `,
  ];

  for (const sql of candidates) {
    try {
      const rows = await repo.manager.query<AssignedUserRow[]>(sql, userIds);
      if (rows.length > 0) return rows;
    } catch {
      // Try next compatible table/column shape.
    }
  }

  return [];
}
