import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchInventoryTypeAndSplitIndex1765343500000
  implements MigrationInterface
{
  name = 'AddBranchInventoryTypeAndSplitIndex1765343500000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ADD COLUMN IF NOT EXISTS "inventory_type" character varying(20)
    `);

    await queryRunner.query(`
      UPDATE "branch_inventory"
      SET "inventory_type" = 'sale'
      WHERE "inventory_type" IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ALTER COLUMN "inventory_type" SET DEFAULT 'sale'
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      ALTER COLUMN "inventory_type" SET NOT NULL
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_branch_inventory_branch_variant_active"
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_inventory_branch_variant_type_price_active"
      ON "branch_inventory" ("branch_id", "book_variant_id", "inventory_type", "warehouse_purchase_price")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_type"
      ON "branch_inventory" ("inventory_type")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_type"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_branch_inventory_branch_variant_type_price_active"
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_inventory_branch_variant_active"
      ON "branch_inventory" ("branch_id", "book_variant_id")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory"
      DROP COLUMN IF EXISTS "inventory_type"
    `);
  }
}

