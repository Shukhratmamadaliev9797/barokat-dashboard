import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchPaymentDocumentNumber1766501300000
  implements MigrationInterface
{
  name = 'AddBranchPaymentDocumentNumber1766501300000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    const tableExists = await queryRunner.hasTable('branch_payment');
    if (!tableExists) return;

    await queryRunner.query(`
      ALTER TABLE "branch_payment"
      ADD COLUMN IF NOT EXISTS "document_number" character varying(40)
    `);

    await queryRunner.query(`
      UPDATE "branch_payment" bp
      SET "document_number" =
        'BPM-' || TO_CHAR(COALESCE(bp."createdAt", NOW()), 'YYYY') || '-' || LPAD(bp.id::text, 4, '0')
      WHERE bp."document_number" IS NULL OR BTRIM(bp."document_number") = ''
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_payment_doc_no_active"
      ON "branch_payment" ("document_number")
      WHERE "isActive" = true
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const tableExists = await queryRunner.hasTable('branch_payment');
    if (!tableExists) return;

    await queryRunner.query(
      `DROP INDEX IF EXISTS "ux_branch_payment_doc_no_active"`,
    );
    await queryRunner.query(
      `ALTER TABLE "branch_payment" DROP COLUMN IF EXISTS "document_number"`,
    );
  }
}
