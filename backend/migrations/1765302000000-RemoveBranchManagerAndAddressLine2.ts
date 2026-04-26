import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveBranchManagerAndAddressLine21765302000000
  implements MigrationInterface
{
  name = 'RemoveBranchManagerAndAddressLine21765302000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "manager_name"
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      DROP COLUMN IF EXISTS "address_line_2"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "manager_name" character varying(255)
    `);
    await queryRunner.query(`
      ALTER TABLE "branch"
      ADD COLUMN IF NOT EXISTS "address_line_2" character varying(255)
    `);
  }
}
