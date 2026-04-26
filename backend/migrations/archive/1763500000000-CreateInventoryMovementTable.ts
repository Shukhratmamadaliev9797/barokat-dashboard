import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateInventoryMovementTable1763500000000 implements MigrationInterface {
  name = 'CreateInventoryMovementTable1763500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "inventory_movement" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "book_variant_id" INTEGER NOT NULL,
        "direction" VARCHAR(20) NOT NULL,
        "source_type" VARCHAR(30) NOT NULL,
        "source_id" INTEGER NOT NULL,
        "source_line_id" INTEGER,
        "batch_id" INTEGER,
        "quantity" INTEGER NOT NULL,
        "unit_cost" NUMERIC(12,2),
        "currency" VARCHAR(4) NOT NULL DEFAULT 'UZS',
        "exchange_rate" NUMERIC(12,4) NOT NULL DEFAULT 1,
        "amount_in_uzs" NUMERIC(16,2),
        "moved_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "notes" TEXT
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_movement"
      ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      ADD COLUMN IF NOT EXISTS "createdBy" VARCHAR(255),
      ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      ADD COLUMN IF NOT EXISTS "updatedBy" VARCHAR(255),
      ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMPTZ,
      ADD COLUMN IF NOT EXISTS "deletedBy" VARCHAR(255),
      ADD COLUMN IF NOT EXISTS "isActive" BOOLEAN NOT NULL DEFAULT true,
      ADD COLUMN IF NOT EXISTS "book_variant_id" INTEGER,
      ADD COLUMN IF NOT EXISTS "direction" VARCHAR(20),
      ADD COLUMN IF NOT EXISTS "source_type" VARCHAR(30),
      ADD COLUMN IF NOT EXISTS "source_id" INTEGER,
      ADD COLUMN IF NOT EXISTS "source_line_id" INTEGER,
      ADD COLUMN IF NOT EXISTS "batch_id" INTEGER,
      ADD COLUMN IF NOT EXISTS "quantity" INTEGER,
      ADD COLUMN IF NOT EXISTS "unit_cost" NUMERIC(12,2),
      ADD COLUMN IF NOT EXISTS "currency" VARCHAR(4) NOT NULL DEFAULT 'UZS',
      ADD COLUMN IF NOT EXISTS "exchange_rate" NUMERIC(12,4) NOT NULL DEFAULT 1,
      ADD COLUMN IF NOT EXISTS "amount_in_uzs" NUMERIC(16,2),
      ADD COLUMN IF NOT EXISTS "moved_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      ADD COLUMN IF NOT EXISTS "notes" TEXT
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_movement_source"
      ON "inventory_movement" ("source_type", "source_id", "direction")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_movement_variant_moved"
      ON "inventory_movement" ("book_variant_id", "moved_at")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_movement_batch"
      ON "inventory_movement" ("batch_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_movement_active_created"
      ON "inventory_movement" ("isActive", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_movement_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_movement_batch"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_movement_variant_moved"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_movement_source"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "inventory_movement"`);
  }
}
