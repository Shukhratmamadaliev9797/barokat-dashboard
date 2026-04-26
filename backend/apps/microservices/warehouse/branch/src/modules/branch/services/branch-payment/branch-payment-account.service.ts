import { BadRequestException } from '@nestjs/common';
import { EntityManager } from 'typeorm';

export async function ensureBranchFinancialAccountId(
  branchId: number,
  manager: EntityManager,
): Promise<number> {
  const inserted = await manager.query<Array<{ id: number | string }>>(
    `
    INSERT INTO financial_account
      (owner_type, owner_id, notes, "isActive", "createdAt", "updatedAt")
    VALUES
      ('branch', $1, 'Auto-created for branch akt-sverka', true, NOW(), NOW())
    ON CONFLICT DO NOTHING
    RETURNING id
    `,
    [branchId],
  );
  const insertedId = Number(inserted[0]?.id ?? 0);
  if (insertedId > 0) return insertedId;

  const rows = await manager.query<Array<{ id: number | string }>>(
    `
    SELECT id
    FROM financial_account
    WHERE owner_type = 'branch'
      AND owner_id = $1
      AND "isActive" = true
    ORDER BY id DESC
    LIMIT 1
    `,
    [branchId],
  );
  const id = Number(rows[0]?.id ?? 0);
  if (id > 0) return id;
  throw new BadRequestException(
    'Fillial uchun financial_account yaratib bo‘lmadi',
  );
}
