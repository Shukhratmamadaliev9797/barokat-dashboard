import { MigrationInterface, QueryRunner } from 'typeorm';

export class SplitOnlineDiscountItems1766904000000
  implements MigrationInterface
{
  name = 'SplitOnlineDiscountItems1766904000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_discount_item" (
        "id" SERIAL NOT NULL,
        "discount_id" integer NOT NULL,
        "book_variant_id" integer NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_online_discount_item_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_online_discount_item_discount_id"
          FOREIGN KEY ("discount_id")
          REFERENCES "online_discount" ("id")
          ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_online_discount_item_discount_variant"
      ON "online_discount_item" ("discount_id", "book_variant_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_discount_item_variant"
      ON "online_discount_item" ("book_variant_id")
    `);

    await queryRunner.query(`
      INSERT INTO "online_discount_item" ("discount_id", "book_variant_id", "createdAt", "updatedAt")
      SELECT d.id, d.book_variant_id, now(), now()
      FROM "online_discount" d
      WHERE d.book_variant_id IS NOT NULL
      ON CONFLICT ("discount_id", "book_variant_id") DO NOTHING
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_discount_variant_active_window"
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_discount_active_window"
      ON "online_discount" ("isActive", "starts_at", "ends_at")
    `);

    await queryRunner.query(`
      ALTER TABLE "online_discount"
      DROP COLUMN IF EXISTS "book_variant_id"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_discount"
      ADD COLUMN IF NOT EXISTS "book_variant_id" integer
    `);

    await queryRunner.query(`
      UPDATE "online_discount" d
      SET "book_variant_id" = src.book_variant_id
      FROM (
        SELECT
          i.discount_id,
          MIN(i.book_variant_id) AS book_variant_id
        FROM "online_discount_item" i
        GROUP BY i.discount_id
      ) src
      WHERE d.id = src.discount_id
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_discount_active_window"
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_discount_variant_active_window"
      ON "online_discount" ("book_variant_id", "isActive", "starts_at", "ends_at")
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_discount_item_variant"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_online_discount_item_discount_variant"
    `);
    await queryRunner.query(`
      DROP TABLE IF EXISTS "online_discount_item"
    `);
  }
}
