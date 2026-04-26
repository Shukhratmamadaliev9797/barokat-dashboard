import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineOrderAddressDetails1766910000000
  implements MigrationInterface
{
  name = 'AddOnlineOrderAddressDetails1766910000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD COLUMN IF NOT EXISTS "apartment_office" character varying(120),
      ADD COLUMN IF NOT EXISTS "entrance" character varying(120),
      ADD COLUMN IF NOT EXISTS "floor" character varying(50),
      ADD COLUMN IF NOT EXISTS "intercom" character varying(120),
      ADD COLUMN IF NOT EXISTS "courier_note" text
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP COLUMN IF EXISTS "courier_note",
      DROP COLUMN IF EXISTS "intercom",
      DROP COLUMN IF EXISTS "floor",
      DROP COLUMN IF EXISTS "entrance",
      DROP COLUMN IF EXISTS "apartment_office"
    `);
  }
}
