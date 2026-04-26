import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateStockMovementLedger1763950000000 implements MigrationInterface {
  name = 'CreateStockMovementLedger1763950000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "stock_movement" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "warehouse_id" INTEGER NOT NULL DEFAULT 1,
        "book_variant_id" INTEGER NOT NULL,
        "direction" VARCHAR(10) NOT NULL,
        "source_type" VARCHAR(40) NOT NULL,
        "source_id" INTEGER NOT NULL,
        "source_line_id" INTEGER,
        "stock_lot_id" INTEGER,
        "lot_number" VARCHAR(80),
        "quantity" NUMERIC(14,3) NOT NULL,
        "unit_cost" NUMERIC(14,2),
        "currency" VARCHAR(4) NOT NULL DEFAULT 'UZS',
        "exchange_rate" NUMERIC(12,4) NOT NULL DEFAULT 1,
        "amount_in_uzs" NUMERIC(16,2),
        "counterparty_type" VARCHAR(20),
        "counterparty_id" INTEGER,
        "moved_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "notes" TEXT
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_stock_movement_source"
      ON "stock_movement" ("source_type", "source_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_stock_movement_variant_wh_moved"
      ON "stock_movement" ("book_variant_id", "warehouse_id", "moved_at")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_stock_movement_counterparty"
      ON "stock_movement" ("counterparty_type", "counterparty_id", "moved_at")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_stock_movement_active_created"
      ON "stock_movement" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      ALTER TABLE "stock_movement"
      DROP CONSTRAINT IF EXISTS "CHK_stock_movement_direction"
    `);
    await queryRunner.query(`
      ALTER TABLE "stock_movement"
      ADD CONSTRAINT "CHK_stock_movement_direction"
      CHECK ("direction" IN ('IN', 'OUT'))
    `);

    await queryRunner.query(`
      INSERT INTO stock_movement
        ("warehouse_id", "book_variant_id", "direction", "source_type", "source_id", "source_line_id",
         "stock_lot_id", "quantity", "unit_cost", "currency", "exchange_rate", "amount_in_uzs",
         "moved_at", "notes", "isActive", "createdAt", "updatedAt", "createdBy")
      SELECT
        1 AS warehouse_id,
        im.book_variant_id,
        CASE
          WHEN im.direction IN ('OUT') THEN 'OUT'
          ELSE 'IN'
        END AS direction,
        im.source_type,
        im.source_id,
        im.source_line_id,
        im.batch_id,
        im.quantity::numeric(14,3),
        im.unit_cost,
        COALESCE(NULLIF(im.currency, ''), 'UZS'),
        COALESCE(im.exchange_rate, 1),
        im.amount_in_uzs,
        im.moved_at,
        im.notes,
        im."isActive",
        im."createdAt",
        im."updatedAt",
        im."createdBy"
      FROM inventory_movement im
      WHERE NOT EXISTS (
        SELECT 1
        FROM stock_movement sm
        WHERE sm.source_type = im.source_type
          AND sm.source_id = im.source_id
          AND COALESCE(sm.source_line_id, 0) = COALESCE(im.source_line_id, 0)
          AND COALESCE(sm.stock_lot_id, 0) = COALESCE(im.batch_id, 0)
          AND sm.direction = CASE WHEN im.direction IN ('OUT') THEN 'OUT' ELSE 'IN' END
          AND sm.quantity = im.quantity::numeric(14,3)
          AND sm.moved_at = im.moved_at
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_stock_movement_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_stock_movement_counterparty"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_stock_movement_variant_wh_moved"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_stock_movement_source"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "stock_movement"`);
  }
}

