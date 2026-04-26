import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddEmployeeAdvancePaymentTable1765332000000 implements MigrationInterface {
  name = 'AddEmployeeAdvancePaymentTable1765332000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "employee_advance_payment" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "employee_id" INTEGER NOT NULL,
        "payment_date" TIMESTAMPTZ NOT NULL,
        "payment_type" VARCHAR(20) NOT NULL,
        "amount" NUMERIC(14,2) NOT NULL,
        "monthly_salary_snapshot" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "remaining_salary_snapshot" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "paid_by_user" VARCHAR(255),
        "note" TEXT,
        "financial_account_id" INTEGER,
        "financial_transaction_id" INTEGER,
        CONSTRAINT "CHK_employee_advance_payment_type"
          CHECK ("payment_type" IN ('som', 'dollar', 'otkazma')),
        CONSTRAINT "FK_employee_advance_payment_employee"
          FOREIGN KEY ("employee_id") REFERENCES "user"("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_employee_advance_payment_active_created"
        ON "employee_advance_payment" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_employee_advance_payment_employee_date"
        ON "employee_advance_payment" ("employee_id", "payment_date")
    `);

    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type"
    `);

    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      ADD CONSTRAINT "CHK_financial_transaction_reference_type"
      CHECK (
        (reference_type IS NULL)
        OR (
          (reference_type)::text = ANY (
            (
              ARRAY[
                'supplier_payment'::character varying,
                'purchase_receipt'::character varying,
                'sale'::character varying,
                'sale_return'::character varying,
                'supplier_return'::character varying,
                'supplier_discount'::character varying,
                'customer_refund'::character varying,
                'customer_payment'::character varying,
                'branch_payment'::character varying,
                'branch_replenishment'::character varying,
                'employee_advance'::character varying
              ]
            )::text[]
          )
        )
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type"
    `);

    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      ADD CONSTRAINT "CHK_financial_transaction_reference_type"
      CHECK (
        (reference_type IS NULL)
        OR (
          (reference_type)::text = ANY (
            (
              ARRAY[
                'supplier_payment'::character varying,
                'purchase_receipt'::character varying,
                'sale'::character varying,
                'sale_return'::character varying,
                'supplier_return'::character varying,
                'supplier_discount'::character varying,
                'customer_refund'::character varying,
                'customer_payment'::character varying,
                'branch_payment'::character varying,
                'branch_replenishment'::character varying
              ]
            )::text[]
          )
        )
      )
    `);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_employee_advance_payment_employee_date"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_employee_advance_payment_active_created"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "employee_advance_payment"`);
  }
}
