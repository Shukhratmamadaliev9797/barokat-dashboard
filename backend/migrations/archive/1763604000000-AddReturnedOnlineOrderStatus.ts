import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddReturnedOnlineOrderStatus1763604000000
  implements MigrationInterface
{
  name = 'AddReturnedOnlineOrderStatus1763604000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_status"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD CONSTRAINT "CHK_online_order_status"
      CHECK ("status" IN ('created','paid','delivered','failed','cancelled','returned'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_status"
    `);

    await queryRunner.query(`
      UPDATE "online_order"
      SET "status" = 'cancelled'
      WHERE "status" = 'returned'
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD CONSTRAINT "CHK_online_order_status"
      CHECK ("status" IN ('created','paid','delivered','failed','cancelled'))
    `);
  }
}
