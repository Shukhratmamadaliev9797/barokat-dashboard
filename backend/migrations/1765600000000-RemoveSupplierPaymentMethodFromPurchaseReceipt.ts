import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveSupplierPaymentMethodFromPurchaseReceipt1765600000000
  implements MigrationInterface
{
  name = 'RemoveSupplierPaymentMethodFromPurchaseReceipt1765600000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "purchase_receipt" DROP COLUMN IF EXISTS "supplier_payment_method"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "purchase_receipt" ADD COLUMN "supplier_payment_method" character varying(20)`,
    );
  }
}

