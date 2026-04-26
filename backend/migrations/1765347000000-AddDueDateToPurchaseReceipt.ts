import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDueDateToPurchaseReceipt1765347000000
  implements MigrationInterface
{
  name = 'AddDueDateToPurchaseReceipt1765347000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "purchase_receipt"
      ADD COLUMN IF NOT EXISTS "due_date" date
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "purchase_receipt"
      DROP COLUMN IF EXISTS "due_date"
    `);
  }
}

