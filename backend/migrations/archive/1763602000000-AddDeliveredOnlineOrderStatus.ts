import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDeliveredOnlineOrderStatus1763602000000
  implements MigrationInterface
{
  name = 'AddDeliveredOnlineOrderStatus1763602000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_status"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD CONSTRAINT "CHK_online_order_status"
      CHECK ("status" IN ('created','paid','delivered','failed','cancelled'))
    `);

    await queryRunner.query(`
      ALTER TABLE "online_notification"
      DROP CONSTRAINT IF EXISTS "CHK_online_notification_category"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_notification"
      ADD CONSTRAINT "CHK_online_notification_category"
      CHECK (
        "category" IN (
          'order_created',
          'order_checked',
          'payment_pending',
          'order_sold',
          'order_delivered',
          'order_rejected',
          'order_cancelled',
          'system'
        )
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_notification"
      DROP CONSTRAINT IF EXISTS "CHK_online_notification_category"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_notification"
      ADD CONSTRAINT "CHK_online_notification_category"
      CHECK (
        "category" IN (
          'order_created',
          'order_checked',
          'payment_pending',
          'order_sold',
          'order_rejected',
          'order_cancelled',
          'system'
        )
      )
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_status"
    `);

    await queryRunner.query(`
      UPDATE "online_order"
      SET "status" = 'paid'
      WHERE "status" = 'delivered'
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD CONSTRAINT "CHK_online_order_status"
      CHECK ("status" IN ('created','paid','failed','cancelled'))
    `);
  }
}
