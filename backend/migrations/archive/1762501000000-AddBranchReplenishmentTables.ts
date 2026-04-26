import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchReplenishmentTables1762501000000 implements MigrationInterface {
  name = 'AddBranchReplenishmentTables1762501000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_replenishment_request" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "request_number" VARCHAR(50) NOT NULL,
        "branch_id" INTEGER NOT NULL,
        "source_warehouse_id" INTEGER NOT NULL,
        "status" VARCHAR(20) NOT NULL DEFAULT 'draft',
        "requested_by_user_id" VARCHAR(255) NOT NULL,
        "approved_by_user_id" VARCHAR(255),
        "requested_at" TIMESTAMPTZ NOT NULL,
        "approved_at" TIMESTAMPTZ,
        "fulfilled_at" TIMESTAMPTZ,
        "notes" TEXT
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_replenishment_request_number_active"
      ON "branch_replenishment_request" ("request_number")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_replenishment_branch_status"
      ON "branch_replenishment_request" ("branch_id", "status")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_replenishment_active_created"
      ON "branch_replenishment_request" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_replenishment_request_line" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "request_id" INTEGER NOT NULL,
        "book_variant_id" INTEGER NOT NULL,
        "requested_quantity" INTEGER NOT NULL,
        "approved_quantity" INTEGER,
        "fulfilled_quantity" INTEGER
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_replenishment_line_request"
      ON "branch_replenishment_request_line" ("request_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_replenishment_line_variant"
      ON "branch_replenishment_request_line" ("book_variant_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_replenishment_line_active_created"
      ON "branch_replenishment_request_line" ("isActive", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_replenishment_line_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_replenishment_line_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_replenishment_line_request"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_replenishment_request_line"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_replenishment_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_replenishment_branch_status"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_branch_replenishment_request_number_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_replenishment_request"`);
  }
}
