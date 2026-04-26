import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddMissingBranchReplenishmentLineCostColumns1765905000000
  implements MigrationInterface
{
  name = 'AddMissingBranchReplenishmentLineCostColumns1765905000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "warehouse_unit_cost" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "transfer_unit_price" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "transfer_profit_per_unit" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "transfer_profit_total" NUMERIC(14,2)
    `);

    await queryRunner.query(`
      UPDATE "branch_replenishment_request_line"
      SET
        "warehouse_unit_cost" = COALESCE("warehouse_unit_cost", "warehouse_unit_cost_snapshot"),
        "transfer_unit_price" = COALESCE("transfer_unit_price", "branch_unit_sale_price_snapshot"),
        "transfer_profit_per_unit" = COALESCE("transfer_profit_per_unit", "transfer_profit_unit_snapshot"),
        "transfer_profit_total" = COALESCE("transfer_profit_total", "transfer_profit_total_snapshot")
      WHERE
        "warehouse_unit_cost_snapshot" IS NOT NULL
        OR "branch_unit_sale_price_snapshot" IS NOT NULL
        OR "transfer_profit_unit_snapshot" IS NOT NULL
        OR "transfer_profit_total_snapshot" IS NOT NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "transfer_profit_total"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "transfer_profit_per_unit"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "transfer_unit_price"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "warehouse_unit_cost"
    `);
  }
}

