import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddIsHomeVisibleToCategory1766611000000
  implements MigrationInterface
{
  name = 'AddIsHomeVisibleToCategory1766611000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "category"
      ADD COLUMN IF NOT EXISTS "is_home_visible" boolean NOT NULL DEFAULT false
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "category"
      DROP COLUMN IF EXISTS "is_home_visible"
    `);
  }
}

