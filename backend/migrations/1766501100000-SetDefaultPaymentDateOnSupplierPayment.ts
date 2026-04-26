import { MigrationInterface, QueryRunner } from 'typeorm';

export class SetDefaultPaymentDateOnSupplierPayment1766501100000
  implements MigrationInterface
{
  name = 'SetDefaultPaymentDateOnSupplierPayment1766501100000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "supplier_payment" sp
      SET "payment_date" = COALESCE(sp."payment_date", sp."transaction_date", sp."createdAt", NOW())
      WHERE sp."payment_date" IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ALTER COLUMN "payment_date" SET DEFAULT now()
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ALTER COLUMN "payment_date" DROP DEFAULT
    `);
  }
}

