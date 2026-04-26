import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddImageAndDescriptionToPublisher1766900000000
  implements MigrationInterface
{
  name = 'AddImageAndDescriptionToPublisher1766900000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "publisher"
      ADD COLUMN IF NOT EXISTS "image_url" character varying(500)
    `);

    await queryRunner.query(`
      ALTER TABLE "publisher"
      ADD COLUMN IF NOT EXISTS "description" text
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "publisher"
      DROP COLUMN IF EXISTS "description"
    `);

    await queryRunner.query(`
      ALTER TABLE "publisher"
      DROP COLUMN IF EXISTS "image_url"
    `);
  }
}
