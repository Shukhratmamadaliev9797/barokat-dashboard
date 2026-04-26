import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDeletedByToBranchWarehouseTransferTables1765344000000
  implements MigrationInterface
{
  name = 'AddDeletedByToBranchWarehouseTransferTables1765344000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_warehouse_transfer"
      ADD COLUMN IF NOT EXISTS "deletedBy" character varying(255)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_warehouse_transfer_line"
      ADD COLUMN IF NOT EXISTS "deletedBy" character varying(255)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_warehouse_transfer_line"
      DROP COLUMN IF EXISTS "deletedBy"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_warehouse_transfer"
      DROP COLUMN IF EXISTS "deletedBy"
    `);
  }
}

