import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateSaleNetProfitSnapshotTable1765338000000
  implements MigrationInterface
{
  name = 'CreateSaleNetProfitSnapshotTable1765338000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "sale_net_profit_snapshot" (
        "id" SERIAL PRIMARY KEY,
        "sale_date" TIMESTAMPTZ NOT NULL,
        "product_name" VARCHAR(500),
        "sale_document_id" INTEGER NOT NULL,
        "sale_document_line_id" INTEGER NOT NULL,
        "warehouse_id" INTEGER,
        "quantity" NUMERIC(14,3) NOT NULL DEFAULT 0,
        "supplier_unit_price" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "sale_unit_price" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "profit_amount" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "source_system" VARCHAR(30) NOT NULL DEFAULT 'warehouse_pos',
        "is_active" BOOLEAN NOT NULL DEFAULT true,
        "created_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updated_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        CONSTRAINT "UQ_sale_net_profit_snapshot_line" UNIQUE ("sale_document_line_id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sale_net_profit_snapshot_sale_date"
      ON "sale_net_profit_snapshot" ("sale_date")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sale_net_profit_snapshot_warehouse_id"
      ON "sale_net_profit_snapshot" ("warehouse_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_sale_net_profit_snapshot_active_date"
      ON "sale_net_profit_snapshot" ("is_active", "sale_date")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_sale_net_profit_snapshot_active_date"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_sale_net_profit_snapshot_warehouse_id"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "IDX_sale_net_profit_snapshot_sale_date"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "sale_net_profit_snapshot"
    `);
  }
}
