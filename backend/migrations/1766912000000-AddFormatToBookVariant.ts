import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddFormatToBookVariant1766912000000 implements MigrationInterface {
  name = 'AddFormatToBookVariant1766912000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      ADD COLUMN IF NOT EXISTS "format" character varying(120)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book_variant"
      DROP COLUMN IF EXISTS "format"
    `);
  }
}
