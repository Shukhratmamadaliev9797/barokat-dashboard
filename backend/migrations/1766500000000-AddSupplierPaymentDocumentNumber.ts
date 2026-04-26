import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSupplierPaymentDocumentNumber1766500000000
  implements MigrationInterface
{
  name = 'AddSupplierPaymentDocumentNumber1766500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ADD COLUMN IF NOT EXISTS "document_number" character varying(40)
    `);

    await queryRunner.query(`
      UPDATE "supplier_payment" sp
      SET "document_number" =
        'SPM-' || TO_CHAR(COALESCE(sp."createdAt", NOW()), 'YYYY') || '-' || LPAD(sp.id::text, 4, '0')
      WHERE sp."document_number" IS NULL OR BTRIM(sp."document_number") = ''
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_supplier_payment_doc_no_active"
      ON "supplier_payment" ("document_number")
      WHERE "isActive" = true
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ux_supplier_payment_doc_no_active"`,
    );
    await queryRunner.query(
      `ALTER TABLE "supplier_payment" DROP COLUMN IF EXISTS "document_number"`,
    );
  }
}

