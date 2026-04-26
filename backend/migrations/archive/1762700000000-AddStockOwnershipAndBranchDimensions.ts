import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddStockOwnershipAndBranchDimensions1762700000000 implements MigrationInterface {
  name = 'AddStockOwnershipAndBranchDimensions1762700000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "purchase_receipt"
      ADD COLUMN IF NOT EXISTS "warehouse_id" INTEGER
    `);

    await queryRunner.query(`
      UPDATE "purchase_receipt"
      SET "warehouse_id" = 1
      WHERE "warehouse_id" IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "purchase_receipt"
      ALTER COLUMN "warehouse_id" SET DEFAULT 1
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_purchase_receipt_warehouse"
      ON "purchase_receipt" ("warehouse_id")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "stock_lot_ownership" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "stock_lot_id" INTEGER NOT NULL,
        "owner_type" VARCHAR(20) NOT NULL DEFAULT 'warehouse',
        "owner_id" INTEGER NOT NULL
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_stock_lot_ownership_lot_active"
      ON "stock_lot_ownership" ("stock_lot_id")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_stock_lot_ownership_owner"
      ON "stock_lot_ownership" ("owner_type", "owner_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_stock_lot_ownership_active_created"
      ON "stock_lot_ownership" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      INSERT INTO "stock_lot_ownership"
        ("stock_lot_id", "owner_type", "owner_id", "isActive", "createdAt", "updatedAt")
      SELECT
        sl.id,
        'warehouse',
        COALESCE(pr.warehouse_id, 1),
        true,
        NOW(),
        NOW()
      FROM "stock_lot" sl
      LEFT JOIN "purchase_receipt" pr
        ON pr.id = sl.purchase_receipt_id
      LEFT JOIN "stock_lot_ownership" slo
        ON slo.stock_lot_id = sl.id
       AND slo."isActive" = true
       AND slo."deletedAt" IS NULL
      WHERE sl."isActive" = true
        AND slo.id IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      ADD COLUMN IF NOT EXISTS "branch_id" INTEGER
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_financial_transaction_branch_date"
      ON "financial_transaction" ("branch_id", "transaction_date")
      WHERE "isActive" = true
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_financial_transaction_branch_date"`);
    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      DROP COLUMN IF EXISTS "branch_id"
    `);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_stock_lot_ownership_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_stock_lot_ownership_owner"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_stock_lot_ownership_lot_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "stock_lot_ownership"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_purchase_receipt_warehouse"`);
    await queryRunner.query(`
      ALTER TABLE "purchase_receipt"
      DROP COLUMN IF EXISTS "warehouse_id"
    `);
  }
}

