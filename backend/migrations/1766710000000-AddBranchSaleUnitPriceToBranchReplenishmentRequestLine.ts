import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchSaleUnitPriceToBranchReplenishmentRequestLine1766710000000
  implements MigrationInterface
{
  name = 'AddBranchSaleUnitPriceToBranchReplenishmentRequestLine1766710000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      ADD COLUMN IF NOT EXISTS "branch_sale_unit_price" NUMERIC(12,2)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request_line"
      DROP COLUMN IF EXISTS "branch_sale_unit_price"
    `);
  }
}

