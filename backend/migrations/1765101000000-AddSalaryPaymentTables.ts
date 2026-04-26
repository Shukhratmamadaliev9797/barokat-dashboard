import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSalaryPaymentTables1765101000000 implements MigrationInterface {
  name = 'AddSalaryPaymentTables1765101000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "salary_payment" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "paid_at" TIMESTAMPTZ NOT NULL,
        "paid_by_user" VARCHAR(255)
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "salary_payment_line" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "salary_payment_id" INTEGER NOT NULL,
        "employee_id" INTEGER NOT NULL,
        "payment_type" VARCHAR(20) NOT NULL,
        "monthly_salary" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "amount" NUMERIC(14,2) NOT NULL,
        CONSTRAINT "CHK_salary_payment_line_type"
          CHECK ("payment_type" IN ('som', 'dollar', 'otkazma')),
        CONSTRAINT "FK_salary_payment_line_doc"
          FOREIGN KEY ("salary_payment_id") REFERENCES "salary_payment"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_salary_payment_line_employee"
          FOREIGN KEY ("employee_id") REFERENCES "user"("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_salary_payment_active_created"
        ON "salary_payment" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_salary_payment_paid_at"
        ON "salary_payment" ("paid_at")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_salary_payment_line_active_created"
        ON "salary_payment_line" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_salary_payment_line_doc"
        ON "salary_payment_line" ("salary_payment_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_salary_payment_line_employee"
        ON "salary_payment_line" ("employee_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_salary_payment_line_employee"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_salary_payment_line_doc"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_salary_payment_line_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_salary_payment_paid_at"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_salary_payment_active_created"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "salary_payment_line"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "salary_payment"`);
  }
}
