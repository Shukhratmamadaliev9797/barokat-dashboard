import { Repository } from 'typeorm';
import { ExchangeRate } from '../../entities/exchange-rate.entity';
import { UserNameRow } from './exchange-rate.types';

export async function resolveUserDisplayNames(
  repo: Repository<ExchangeRate>,
  rawUserIds: string[],
): Promise<Map<string, string>> {
  const uniqueIds = [
    ...new Set(rawUserIds.map((id) => id.trim()).filter(Boolean)),
  ];
  const numericIds = uniqueIds
    .map((id) => Number(id))
    .filter((id) => Number.isInteger(id) && id > 0);
  const result = new Map<string, string>();

  if (numericIds.length > 0) {
    const placeholders = numericIds.map((_, idx) => `$${idx + 1}`).join(', ');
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
        const rows = await repo.manager.query<UserNameRow[]>(sql, numericIds);
        for (const row of rows) {
          const id = String(row.id ?? '').trim();
          if (!id) continue;
          const fullName = String(row.fullName ?? '').trim();
          const username = String(row.username ?? '').trim();
          result.set(id, fullName || username || `#${id}`);
        }
        if (rows.length > 0) break;
      } catch {
        // Try next compatible table/column shape.
      }
    }
  }

  for (const id of uniqueIds) {
    if (!result.has(id)) result.set(id, id);
  }
  return result;
}
