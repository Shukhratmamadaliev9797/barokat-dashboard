import { MigrationInterface, QueryRunner } from 'typeorm';

export class DropLegacyOnlineOrderLinePriceColumns1766907000000
  implements MigrationInterface
{
  name = 'DropLegacyOnlineOrderLinePriceColumns1766907000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "line_total"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      DROP COLUMN IF EXISTS "unit_price"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "unit_price" numeric(14,2) NOT NULL DEFAULT 0
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order_line"
      ADD COLUMN IF NOT EXISTS "line_total" numeric(14,2) NOT NULL DEFAULT 0
    `);

    await queryRunner.query(`
      UPDATE "online_order_line"
      SET
        "unit_price" = COALESCE("final_unit_price", "original_unit_price", 0),
        "line_total" = COALESCE("final_unit_price", "original_unit_price", 0) * COALESCE("quantity", 0)
    `);
  }
}
