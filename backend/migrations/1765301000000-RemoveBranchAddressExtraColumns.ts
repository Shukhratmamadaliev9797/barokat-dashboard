import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveBranchAddressExtraColumns1765301000000
  implements MigrationInterface
{
  name = 'RemoveBranchAddressExtraColumns1765301000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "timezone"
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "postal_code"
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "country_code"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "postal_code" character varying(30)
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "country_code" character varying(2) DEFAULT 'UZ' NOT NULL
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "timezone" character varying(64)
    `);
  }
}
