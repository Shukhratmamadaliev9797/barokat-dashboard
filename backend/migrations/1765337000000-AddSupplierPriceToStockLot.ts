import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSupplierPriceToStockLot1765337000000
  implements MigrationInterface
{
  name = 'AddSupplierPriceToStockLot1765337000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "stock_lot"
      ADD COLUMN IF NOT EXISTS "supplier_price" NUMERIC(12,2)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "stock_lot"
      DROP COLUMN IF EXISTS "supplier_price"
    `);
  }
}
