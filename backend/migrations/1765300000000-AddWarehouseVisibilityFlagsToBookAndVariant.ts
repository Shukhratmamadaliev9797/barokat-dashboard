import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddWarehouseVisibilityFlagsToBookAndVariant1765300000000
  implements MigrationInterface
{
  name = 'AddWarehouseVisibilityFlagsToBookAndVariant1765300000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book"
      ADD COLUMN IF NOT EXISTS "is_visible_in_warehouse" BOOLEAN
    `);
    await queryRunner.query(`
      UPDATE "book"
      SET "is_visible_in_warehouse" = true
      WHERE "is_visible_in_warehouse" IS NULL
    `);
    await queryRunner.query(`
      ALTER TABLE "book"
      ALTER COLUMN "is_visible_in_warehouse" SET DEFAULT true
    `);
    await queryRunner.query(`
      ALTER TABLE "book"
      ALTER COLUMN "is_visible_in_warehouse" SET NOT NULL
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_visible_in_warehouse"
      ON "book" ("is_visible_in_warehouse")
    `);

    await queryRunner.query(`
      ALTER TABLE "book_variant"
      ADD COLUMN IF NOT EXISTS "is_visible_in_warehouse" BOOLEAN
    `);
    await queryRunner.query(`
      UPDATE "book_variant"
      SET "is_visible_in_warehouse" = true
      WHERE "is_visible_in_warehouse" IS NULL
    `);
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      ALTER COLUMN "is_visible_in_warehouse" SET DEFAULT true
    `);
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      ALTER COLUMN "is_visible_in_warehouse" SET NOT NULL
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_variant_visible_in_warehouse"
      ON "book_variant" ("is_visible_in_warehouse")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_book_variant_visible_in_warehouse"
    `);
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      DROP COLUMN IF EXISTS "is_visible_in_warehouse"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_book_visible_in_warehouse"
    `);
    await queryRunner.query(`
      ALTER TABLE "book"
      DROP COLUMN IF EXISTS "is_visible_in_warehouse"
    `);
  }
}
