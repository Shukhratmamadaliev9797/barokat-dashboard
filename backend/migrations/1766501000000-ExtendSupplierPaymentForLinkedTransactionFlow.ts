import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExtendSupplierPaymentForLinkedTransactionFlow1766501000000
  implements MigrationInterface
{
  name = 'ExtendSupplierPaymentForLinkedTransactionFlow1766501000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ADD COLUMN IF NOT EXISTS "financial_transaction_id" integer
    `);

    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ADD COLUMN IF NOT EXISTS "direction" character varying(6) NOT NULL DEFAULT 'CREDIT'
    `);

    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ADD COLUMN IF NOT EXISTS "amount" numeric(14,2) NOT NULL DEFAULT '0'
    `);

    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ADD COLUMN IF NOT EXISTS "currency" character varying(4) NOT NULL DEFAULT 'UZS'
    `);

    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ADD COLUMN IF NOT EXISTS "payment_method" character varying(20)
    `);

    await queryRunner.query(`
      ALTER TABLE "supplier_payment"
      ADD COLUMN IF NOT EXISTS "transaction_date" timestamptz NOT NULL DEFAULT now()
    `);

    await queryRunner.query(`
      UPDATE "supplier_payment" sp
      SET "transaction_date" = COALESCE(sp."payment_date", sp."createdAt", NOW())
      WHERE sp."transaction_date" IS NULL
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_supplier_payment_ft_active"
      ON "supplier_payment" ("financial_transaction_id")
      WHERE "isActive" = true
        AND "financial_transaction_id" IS NOT NULL
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_payment_supplier_created"
      ON "supplier_payment" ("supplier_id", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_payment_active_created"
      ON "supplier_payment" ("isActive", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_supplier_payment_active_created"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_supplier_payment_supplier_created"`,
    );
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_supplier_payment_ft_active"`);

    await queryRunner.query(
      `ALTER TABLE "supplier_payment" DROP COLUMN IF EXISTS "transaction_date"`,
    );
    await queryRunner.query(
      `ALTER TABLE "supplier_payment" DROP COLUMN IF EXISTS "payment_method"`,
    );
    await queryRunner.query(
      `ALTER TABLE "supplier_payment" DROP COLUMN IF EXISTS "currency"`,
    );
    await queryRunner.query(
      `ALTER TABLE "supplier_payment" DROP COLUMN IF EXISTS "amount"`,
    );
    await queryRunner.query(
      `ALTER TABLE "supplier_payment" DROP COLUMN IF EXISTS "direction"`,
    );
    await queryRunner.query(
      `ALTER TABLE "supplier_payment" DROP COLUMN IF EXISTS "financial_transaction_id"`,
    );
  }
}

