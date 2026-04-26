import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEmployeeSalaryCycleTable1765334000000
  implements MigrationInterface
{
  name = 'CreateEmployeeSalaryCycleTable1765334000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "employee_salary_cycle" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "employee_id" INTEGER NOT NULL,
        "year" INTEGER NOT NULL,
        "month" INTEGER NOT NULL,
        "base_salary" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "advance_paid_total" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "salary_paid_total" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "remaining_amount" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "status" VARCHAR(20) NOT NULL DEFAULT 'open',
        "closed_at" TIMESTAMPTZ,
        CONSTRAINT "FK_employee_salary_cycle_employee"
          FOREIGN KEY ("employee_id") REFERENCES "user"("id"),
        CONSTRAINT "CHK_employee_salary_cycle_month"
          CHECK ("month" BETWEEN 1 AND 12),
        CONSTRAINT "CHK_employee_salary_cycle_status"
          CHECK ("status" IN ('open', 'closed'))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_employee_salary_cycle_active_created"
        ON "employee_salary_cycle" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_employee_salary_cycle_employee_period"
        ON "employee_salary_cycle" ("employee_id", "year", "month")
        WHERE "isActive" = true
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_employee_salary_cycle_employee_period"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_employee_salary_cycle_active_created"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "employee_salary_cycle"`);
  }
}
