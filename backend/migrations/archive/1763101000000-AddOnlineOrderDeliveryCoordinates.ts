import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineOrderDeliveryCoordinates1763101000000 implements MigrationInterface {
  name = 'AddOnlineOrderDeliveryCoordinates1763101000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD COLUMN IF NOT EXISTS "delivery_lat" double precision
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD COLUMN IF NOT EXISTS "delivery_lng" double precision
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP COLUMN IF EXISTS "delivery_lng"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP COLUMN IF EXISTS "delivery_lat"
    `);
  }
}
