import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchArchiveAuditColumns1765346000000
  implements MigrationInterface
{
  name = 'AddBranchArchiveAuditColumns1765346000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "archived_at" TIMESTAMPTZ
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "archived_by" character varying(255)
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "archive_reason" text
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "archive_reason"
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "archived_by"
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "archived_at"
    `);
  }
}

