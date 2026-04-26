import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBookVariantInventoryAuditColumns1763612000000
  implements MigrationInterface
{
  name = 'AddBookVariantInventoryAuditColumns1763612000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      ADD COLUMN IF NOT EXISTS "last_inventoried_at" TIMESTAMPTZ
    `);
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      ADD COLUMN IF NOT EXISTS "last_inventory_document_id" INTEGER
    `);
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      ADD COLUMN IF NOT EXISTS "last_inventoried_by" VARCHAR(255)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_variant_last_inventoried_at"
      ON "book_variant" ("last_inventoried_at")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_variant_last_inventory_document_id"
      ON "book_variant" ("last_inventory_document_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_book_variant_last_inventory_document_id"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_book_variant_last_inventoried_at"
    `);

    await queryRunner.query(`
      ALTER TABLE "book_variant"
      DROP COLUMN IF EXISTS "last_inventoried_by"
    `);
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      DROP COLUMN IF EXISTS "last_inventory_document_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      DROP COLUMN IF EXISTS "last_inventoried_at"
    `);
  }
}
