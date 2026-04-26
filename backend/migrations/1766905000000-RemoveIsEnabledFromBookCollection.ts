import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveIsEnabledFromBookCollection1766905000000
  implements MigrationInterface
{
  name = 'RemoveIsEnabledFromBookCollection1766905000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book_collection"
      DROP COLUMN IF EXISTS "is_enabled"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book_collection"
      ADD COLUMN IF NOT EXISTS "is_enabled" boolean NOT NULL DEFAULT true
    `);
  }
}

