import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveDraftStatusFromSupplierReturn1766501200000
  implements MigrationInterface
{
  name = 'RemoveDraftStatusFromSupplierReturn1766501200000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE supplier_return
      SET status = 'confirmed'
      WHERE status IS DISTINCT FROM 'confirmed'
    `);

    await queryRunner.query(`
      DO $$
      DECLARE
        constraint_name text;
      BEGIN
        SELECT conname
        INTO constraint_name
        FROM pg_constraint
        WHERE conrelid = 'supplier_return'::regclass
          AND contype = 'c'
          AND pg_get_constraintdef(oid) ILIKE '%status%';

        IF constraint_name IS NOT NULL THEN
          EXECUTE format('ALTER TABLE supplier_return DROP CONSTRAINT %I', constraint_name);
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      ALTER TABLE supplier_return
      ALTER COLUMN status SET DEFAULT 'confirmed'
    `);

    await queryRunner.query(`
      ALTER TABLE supplier_return
      ADD CONSTRAINT "CHK_supplier_return_status"
      CHECK (status IN ('confirmed'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE supplier_return
      DROP CONSTRAINT IF EXISTS "CHK_supplier_return_status"
    `);

    await queryRunner.query(`
      ALTER TABLE supplier_return
      ALTER COLUMN status SET DEFAULT 'draft'
    `);

    await queryRunner.query(`
      ALTER TABLE supplier_return
      ADD CONSTRAINT "CHK_supplier_return_status"
      CHECK (status IN ('draft', 'confirmed', 'cancelled'))
    `);
  }
}
