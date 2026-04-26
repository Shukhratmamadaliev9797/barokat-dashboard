import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDiscountSnapshotToOnlineOrderLine1766906000000
  implements MigrationInterface
{
  name = 'AddDiscountSnapshotToOnlineOrderLine1766906000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "original_unit_price" numeric(14,2) NOT NULL DEFAULT 0
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "final_unit_price" numeric(14,2) NOT NULL DEFAULT 0
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "discount_id" integer NULL
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "discount_type" varchar(20) NULL
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "discount_value" numeric(12,2) NULL
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "discount_amount_per_unit" numeric(14,2) NOT NULL DEFAULT 0
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "line_discount_total" numeric(14,2) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      UPDATE "online_order_line"
      SET
        "original_unit_price" = COALESCE(NULLIF("original_unit_price", 0), "unit_price", 0),
        "final_unit_price" = COALESCE(NULLIF("final_unit_price", 0), "unit_price", 0)
    `);

    await queryRunner.query(`
      UPDATE "online_order_line"
      SET
        "discount_amount_per_unit" = GREATEST(
          0,
          COALESCE("original_unit_price", "unit_price", 0) -
          COALESCE("final_unit_price", "unit_price", 0)
        ),
        "line_discount_total" = GREATEST(
          0,
          (
            COALESCE("original_unit_price", "unit_price", 0) -
            COALESCE("final_unit_price", "unit_price", 0)
          ) * COALESCE("quantity", 0)
        )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_line_discount_id"
      ON "online_order_line" ("discount_id")
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'fk_online_order_line_discount_id'
        ) THEN
          ALTER TABLE "online_order_line"
          ADD CONSTRAINT "fk_online_order_line_discount_id"
          FOREIGN KEY ("discount_id")
          REFERENCES "online_discount" ("id")
          ON DELETE SET NULL;
        END IF;
      END $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP CONSTRAINT IF EXISTS "fk_online_order_line_discount_id"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_order_line_discount_id"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "line_discount_total"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "discount_amount_per_unit"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "discount_value"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "discount_type"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "discount_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "final_unit_price"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "original_unit_price"
    `);
  }
}
