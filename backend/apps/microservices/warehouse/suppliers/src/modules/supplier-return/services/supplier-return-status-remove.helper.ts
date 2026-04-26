import type { SupplierReturn } from '../entities/supplier-return.entity';
import type { SupplierReturnServiceDeps } from './supplier-return.service.types';
import { restoreStockForSupplierReturnDelete } from './supplier-return-stock-restore.helper';

export async function removeSupplierReturnDoc(params: {
  item: SupplierReturn;
  deps: SupplierReturnServiceDeps;
}): Promise<void> {
  const { item, deps } = params;
  const affectedAccountIds = new Set<number>();

  await deps.repo.manager.transaction(async (manager) => {
    const financialRows = await manager.query(
      `
        SELECT DISTINCT financial_account_id AS "financialAccountId"
        FROM financial_transaction
        WHERE reference_id = $1
          AND reference_type = 'supplier_return'
      `,
      [item.id],
    );

    for (const row of financialRows as Array<{ financialAccountId: unknown }>) {
      const accountId = Number(row.financialAccountId ?? 0);
      if (accountId > 0) affectedAccountIds.add(accountId);
    }

    if (item.status === 'confirmed') {
      await restoreStockForSupplierReturnDelete({ item, manager });
    }

    await manager.query(
      `DELETE FROM financial_transaction WHERE reference_id = $1 AND reference_type = 'supplier_return'`,
      [item.id],
    );
    await manager.query(
      `DELETE FROM stock_movement WHERE source_type = 'supplier_return' AND source_id = $1`,
      [item.id],
    );
    await manager.query(`DELETE FROM supplier_return_line WHERE supplier_return_id = $1`, [item.id]);
    await manager.query(`DELETE FROM supplier_return WHERE id = $1`, [item.id]);
  });

  await Promise.all(
    Array.from(affectedAccountIds).map((accountId) =>
      deps.financialAccountService.invalidateBalanceCache(accountId),
    ),
  );
}
