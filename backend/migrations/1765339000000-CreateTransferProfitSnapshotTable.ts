import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTransferProfitSnapshotTable1765339000000
  implements MigrationInterface
{
  name = 'CreateTransferProfitSnapshotTable1765339000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "transfer_profit_snapshot" (
        "id" SERIAL PRIMARY KEY,
        "transfer_date" TIMESTAMPTZ NOT NULL,
        "request_id" INTEGER NOT NULL,
        "request_number" VARCHAR(50),
        "request_line_id" INTEGER NOT NULL,
        "branch_id" INTEGER NOT NULL,
        "book_variant_id" INTEGER NOT NULL,
        "product_name" VARCHAR(500),
        "quantity" NUMERIC(14,3) NOT NULL DEFAULT 0,
        "warehouse_unit_cost" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "branch_unit_sale_price" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "total_cost" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "total_sale" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "transfer_profit" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "status" VARCHAR(20) NOT NULL DEFAULT 'approved',
        "is_active" BOOLEAN NOT NULL DEFAULT true,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CONSTRAINT "UQ_transfer_profit_snapshot_line" UNIQUE ("request_line_id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_transfer_profit_snapshot_branch_date"
      ON "transfer_profit_snapshot" ("branch_id", "transfer_date")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_transfer_profit_snapshot_active_date"
      ON "transfer_profit_snapshot" ("is_active", "transfer_date")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_transfer_profit_snapshot_active_date"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_transfer_profit_snapshot_branch_date"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "transfer_profit_snapshot"
    `);
  }
}

