import type { MigrationInterface, QueryRunner } from 'typeorm';

export class UpdateOnlineOrderDeliveryAndStatuses1763600000000
  implements MigrationInterface
{
  name = 'UpdateOnlineOrderDeliveryAndStatuses1763600000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD COLUMN IF NOT EXISTS "delivery_type" VARCHAR(20) NOT NULL DEFAULT 'home',
      ADD COLUMN IF NOT EXISTS "pickup_point" VARCHAR(500)
    `);

    await queryRunner.query(`
      UPDATE "online_order"
      SET "delivery_type" = 'home'
      WHERE "delivery_type" IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_status"
    `);

    await queryRunner.query(`
      UPDATE "online_order"
      SET "status" = CASE
        WHEN "status" IN ('submitted', 'checked', 'payment_pending') THEN 'created'
        WHEN "status" = 'sold' THEN 'paid'
        WHEN "status" = 'rejected' THEN 'failed'
        WHEN "status" = 'cancelled' THEN 'cancelled'
        ELSE COALESCE("status", 'created')
      END
      WHERE "status" NOT IN ('created', 'paid', 'failed', 'cancelled') OR "status" IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ALTER COLUMN "status" SET DEFAULT 'created'
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD CONSTRAINT "CHK_online_order_status"
      CHECK ("status" IN ('created','paid','failed','cancelled'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_status"
    `);

    await queryRunner.query(`
      UPDATE "online_order"
      SET "status" = CASE
        WHEN "status" = 'created' THEN 'submitted'
        WHEN "status" = 'paid' THEN 'sold'
        WHEN "status" = 'failed' THEN 'rejected'
        WHEN "status" = 'cancelled' THEN 'cancelled'
        ELSE COALESCE("status", 'submitted')
      END
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ALTER COLUMN "status" SET DEFAULT 'submitted'
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD CONSTRAINT "CHK_online_order_status"
      CHECK ("status" IN ('submitted','checked','payment_pending','sold','rejected','cancelled'))
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP COLUMN IF EXISTS "pickup_point",
      DROP COLUMN IF EXISTS "delivery_type"
    `);
  }
}
