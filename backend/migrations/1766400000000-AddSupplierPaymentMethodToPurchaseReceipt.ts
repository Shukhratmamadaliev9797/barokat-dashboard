import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSupplierPaymentMethodToPurchaseReceipt1766400000000
  implements MigrationInterface
{
  name = 'AddSupplierPaymentMethodToPurchaseReceipt1766400000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "purchase_receipt"
      ADD COLUMN IF NOT EXISTS "supplier_payment_method" character varying(20)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "purchase_receipt"
      DROP COLUMN IF EXISTS "supplier_payment_method"
    `);
  }
}
