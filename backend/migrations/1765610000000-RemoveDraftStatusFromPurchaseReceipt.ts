import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveDraftStatusFromPurchaseReceipt1765610000000
  implements MigrationInterface
{
  name = 'RemoveDraftStatusFromPurchaseReceipt1765610000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE purchase_receipt
      SET status = 'confirmed'
      WHERE status = 'draft'
    `);

    await queryRunner.query(`
      DO $$
      DECLARE
        constraint_name text;
      BEGIN
        SELECT conname
        INTO constraint_name
        FROM pg_constraint
        WHERE conrelid = 'purchase_receipt'::regclass
          AND contype = 'c'
          AND pg_get_constraintdef(oid) ILIKE '%status%';

        IF constraint_name IS NOT NULL THEN
          EXECUTE format('ALTER TABLE purchase_receipt DROP CONSTRAINT %I', constraint_name);
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      ALTER TABLE purchase_receipt
      ALTER COLUMN status SET DEFAULT 'confirmed'
    `);

    await queryRunner.query(`
      ALTER TABLE purchase_receipt
      ADD CONSTRAINT "CHK_purchase_receipt_status"
      CHECK (status IN ('confirmed', 'cancelled'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE purchase_receipt
      DROP CONSTRAINT IF EXISTS "CHK_purchase_receipt_status"
    `);

    await queryRunner.query(`
      ALTER TABLE purchase_receipt
      ALTER COLUMN status SET DEFAULT 'draft'
    `);

    await queryRunner.query(`
      ALTER TABLE purchase_receipt
      ADD CONSTRAINT "CHK_purchase_receipt_status"
      CHECK (status IN ('draft', 'confirmed', 'cancelled'))
    `);
  }
}
