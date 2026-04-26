import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddImageUrlToBookCollection1766612000000
  implements MigrationInterface
{
  name = 'AddImageUrlToBookCollection1766612000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book_collection"
      ADD COLUMN IF NOT EXISTS "image_url" character varying(500)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book_collection"
      DROP COLUMN IF EXISTS "image_url"
    `);
  }
}
