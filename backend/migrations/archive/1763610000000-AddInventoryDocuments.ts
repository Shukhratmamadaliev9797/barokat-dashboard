import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddInventoryDocuments1763610000000 implements MigrationInterface {
  name = 'AddInventoryDocuments1763610000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "inventory_document" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "document_number" VARCHAR(50) NOT NULL,
        "status" VARCHAR(20) NOT NULL DEFAULT 'draft',
        "warehouse_id" INTEGER NOT NULL DEFAULT 1,
        "counted_at" TIMESTAMPTZ NOT NULL,
        "responsible_user_id" INTEGER,
        "responsible_name" VARCHAR(255),
        "notes" TEXT,
        "confirmed_at" TIMESTAMPTZ,
        "confirmed_by" VARCHAR(255),
        CONSTRAINT "uq_inventory_document_number" UNIQUE ("document_number"),
        CONSTRAINT "chk_inventory_document_status"
          CHECK ("status" IN ('draft', 'confirmed', 'cancelled'))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_status"
      ON "inventory_document" ("status")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_warehouse"
      ON "inventory_document" ("warehouse_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_counted_at"
      ON "inventory_document" ("counted_at")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "inventory_document_line" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "inventory_document_id" INTEGER NOT NULL,
        "book_variant_id" INTEGER NOT NULL,
        "sku" VARCHAR(100) NOT NULL,
        "title" VARCHAR(255) NOT NULL,
        "unit" VARCHAR(40),
        "system_quantity" INTEGER NOT NULL DEFAULT 0,
        "counted_quantity" INTEGER NOT NULL DEFAULT 0,
        "difference_quantity" INTEGER NOT NULL DEFAULT 0,
        "unit_cost" NUMERIC(12,2) NOT NULL DEFAULT 0,
        "difference_amount" NUMERIC(14,2) NOT NULL DEFAULT 0
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_line_document"
      ON "inventory_document_line" ("inventory_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_line_variant"
      ON "inventory_document_line" ("book_variant_id")
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_document_line"
      ADD CONSTRAINT "fk_inventory_document_line_document"
      FOREIGN KEY ("inventory_document_id")
      REFERENCES "inventory_document" ("id")
      ON DELETE CASCADE
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "inventory_document_line"
      DROP CONSTRAINT IF EXISTS "fk_inventory_document_line_document"
    `);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_document_line_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_document_line_document"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "inventory_document_line"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_document_counted_at"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_document_warehouse"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_inventory_document_status"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "inventory_document"`);
  }
}
