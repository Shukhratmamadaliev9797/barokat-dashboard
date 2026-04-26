import {
  BranchArchiveCheckResult,
  BranchDeleteDeps,
} from './branch-delete.types';

export async function collectBranchArchiveCheck(
  deps: BranchDeleteDeps,
  id: number,
): Promise<BranchArchiveCheckResult> {
  const [replenishmentRow] = await deps.replenishmentRepo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM branch_replenishment_request
    WHERE branch_id = $1
      AND "isActive" = true
      AND status IN ('submitted', 'approved')
    `,
    [id],
  );
  const openReplenishmentCount = Number(replenishmentRow?.count ?? 0);

  const [totalReplenishmentRow] = await deps.replenishmentRepo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM branch_replenishment_request
    WHERE branch_id = $1
      AND "isActive" = true
    `,
    [id],
  );
  const totalReplenishmentCount = Number(totalReplenishmentRow?.count ?? 0);

  const [transferRow] = await deps.transferRepo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM branch_warehouse_transfer
    WHERE branch_id = $1
      AND "isActive" = true
      AND status = 'transferred'
    `,
    [id],
  );
  const openTransferCount = Number(transferRow?.count ?? 0);

  const [totalTransferRow] = await deps.transferRepo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM branch_warehouse_transfer
    WHERE branch_id = $1
      AND "isActive" = true
    `,
    [id],
  );
  const totalTransferCount = Number(totalTransferRow?.count ?? 0);

  const [workerRow] = await deps.userBranchRepo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM user_branch
    WHERE branch_id = $1
      AND "isActive" = true
    `,
    [id],
  );
  const activeWorkerCount = Number(workerRow?.count ?? 0);

  const [inventoryRow] = await deps.inventoryRepo.manager.query<
    Array<{ onHand: string | number; reserved: string | number }>
  >(
    `
    SELECT
      COALESCE(SUM(on_hand_quantity), 0) AS "onHand",
      COALESCE(SUM(reserved_quantity), 0) AS "reserved"
    FROM branch_inventory
    WHERE branch_id = $1
      AND "isActive" = true
    `,
    [id],
  );
  const totalOnHandQuantity = Number(inventoryRow?.onHand ?? 0);
  const totalReservedQuantity = Number(inventoryRow?.reserved ?? 0);

  const [inventoryCountRow] = await deps.inventoryRepo.manager.query<
    Array<{ count: string | number }>
  >(
    `
    SELECT COUNT(*) AS count
    FROM branch_inventory
    WHERE branch_id = $1
      AND "isActive" = true
    `,
    [id],
  );
  const activeInventoryLineCount = Number(inventoryCountRow?.count ?? 0);

  const debtRawRows = await deps.repo.manager.query<
    Array<{ currency: string; debit: string | number; credit: string | number }>
  >(
    `
    SELECT
      ft.currency AS currency,
      COALESCE(SUM(CASE WHEN ft.direction = 'DEBIT' THEN ft.amount ELSE 0 END), 0) AS debit,
      COALESCE(SUM(CASE WHEN ft.direction = 'CREDIT' THEN ft.amount ELSE 0 END), 0) AS credit
    FROM financial_transaction ft
    INNER JOIN financial_account fa
      ON fa.id = ft.financial_account_id
    WHERE ft."isActive" = true
      AND fa.owner_type = 'branch'
      AND fa.owner_id = $1
    GROUP BY ft.currency
    `,
    [id],
  );
  const debtRows = debtRawRows
    .map((row) => ({
      currency: String(row.currency ?? 'UZS').toUpperCase(),
      balance: Number(Number(row.debit ?? 0) - Number(row.credit ?? 0)),
    }))
    .filter((row) => Number.isFinite(row.balance) && row.balance > 0);

  return {
    openReplenishmentCount,
    openTransferCount,
    totalReplenishmentCount,
    totalTransferCount,
    activeWorkerCount,
    activeInventoryLineCount,
    totalOnHandQuantity,
    totalReservedQuantity,
    debtRows,
  };
}
