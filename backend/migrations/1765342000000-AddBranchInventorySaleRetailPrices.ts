import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchInventorySaleRetailPrices1765342000000 implements MigrationInterface {
  name = 'AddBranchInventorySaleRetailPrices1765342000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ADD COLUMN IF NOT EXISTS "sale_price" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ADD COLUMN IF NOT EXISTS "retail_price" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      UPDATE "branch_inventory"
      SET "sale_price" = COALESCE("selling_price", 0)
      WHERE "sale_price" IS NULL
    `);

    await queryRunner.query(`
      UPDATE "branch_inventory"
      SET "retail_price" = COALESCE("sale_price", "selling_price", 0)
      WHERE "retail_price" IS NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      DROP COLUMN IF EXISTS "retail_price"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      DROP COLUMN IF EXISTS "sale_price"
    `);
  }
}
