import { MigrationInterface, QueryRunner } from 'typeorm';

export class BranchInventoryPriceSplit1765330000000 implements MigrationInterface {
  name = 'BranchInventoryPriceSplit1765330000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ADD COLUMN IF NOT EXISTS "warehouse_purchase_price" NUMERIC(12,2) NOT NULL DEFAULT '0'
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ADD COLUMN IF NOT EXISTS "selling_price" NUMERIC(12,2)
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'branch_inventory'
            AND column_name = 'average_cost'
        ) THEN
          UPDATE "branch_inventory"
          SET "warehouse_purchase_price" = COALESCE("average_cost", 0)
          WHERE "warehouse_purchase_price" = 0;

          ALTER TABLE "branch_inventory"
          DROP COLUMN "average_cost";
        END IF;
      END $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ADD COLUMN IF NOT EXISTS "average_cost" NUMERIC(12,2) NOT NULL DEFAULT '0'
    `);

    await queryRunner.query(`
      UPDATE "branch_inventory"
      SET "average_cost" = COALESCE("warehouse_purchase_price", 0)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      DROP COLUMN IF EXISTS "selling_price"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      DROP COLUMN IF EXISTS "warehouse_purchase_price"
    `);
  }
}

