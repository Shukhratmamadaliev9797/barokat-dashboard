import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserBranchTable1762800000000 implements MigrationInterface {
  name = 'AddUserBranchTable1762800000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "user_branch" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "user_id" INTEGER NOT NULL,
        "branch_id" INTEGER NOT NULL,
        "is_primary" BOOLEAN NOT NULL DEFAULT false
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_user_branch_user_branch_active"
      ON "user_branch" ("user_id", "branch_id")
      WHERE "isActive" = true
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_user_branch_primary_user_active"
      ON "user_branch" ("user_id")
      WHERE "isActive" = true AND "is_primary" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_user_branch_branch_active"
      ON "user_branch" ("branch_id", "isActive")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_user_branch_user_active"
      ON "user_branch" ("user_id", "isActive")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_user_branch_user_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_user_branch_branch_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_user_branch_primary_user_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_user_branch_user_branch_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "user_branch"`);
  }
}
