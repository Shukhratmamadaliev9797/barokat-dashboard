import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchTransferProfitSnapshots1765336000000
  implements MigrationInterface
{
  name = 'AddBranchTransferProfitSnapshots1765336000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "warehouse_unit_cost_snapshot" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "branch_unit_sale_price_snapshot" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "transfer_profit_unit_snapshot" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "transfer_profit_total_snapshot" NUMERIC(14,2)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "transfer_profit_total_snapshot"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "transfer_profit_unit_snapshot"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "branch_unit_sale_price_snapshot"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "warehouse_unit_cost_snapshot"
    `);
  }
}
