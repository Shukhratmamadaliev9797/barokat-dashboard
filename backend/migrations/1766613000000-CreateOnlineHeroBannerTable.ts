import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOnlineHeroBannerTable1766613000000
  implements MigrationInterface
{
  name = 'CreateOnlineHeroBannerTable1766613000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_hero_banner" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "image_url" character varying(1000) NOT NULL,
        "link_url" character varying(1000),
        "sort_order" integer NOT NULL DEFAULT 0,
        CONSTRAINT "PK_online_hero_banner_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_hero_banner_active_sort_created"
      ON "online_hero_banner" ("isActive", "sort_order", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_hero_banner_active_sort_created"
    `);
    await queryRunner.query(`
      DROP TABLE IF EXISTS "online_hero_banner"
    `);
  }
}

