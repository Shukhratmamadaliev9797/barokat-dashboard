import { MigrationInterface, QueryRunner } from 'typeorm';

export class AlignOnlineOrderRefundStatusConstraint1766908000000
  implements MigrationInterface
{
  name = 'AlignOnlineOrderRefundStatusConstraint1766908000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "online_order_refund"
      SET "status" = CASE
        WHEN "status" = 'succeeded' THEN 'approved'
        WHEN "status" = 'failed' THEN 'cancelled'
        WHEN "status" = 'processing' THEN 'requested'
        ELSE "status"
      END
      WHERE "status" IN ('succeeded', 'failed', 'processing')
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order_refund"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_refund_status"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order_refund"
      ADD CONSTRAINT "CHK_online_order_refund_status"
      CHECK ("status" IN ('requested','approved','cancelled'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "online_order_refund"
      SET "status" = CASE
        WHEN "status" = 'approved' THEN 'succeeded'
        WHEN "status" = 'cancelled' THEN 'failed'
        ELSE "status"
      END
      WHERE "status" IN ('approved', 'cancelled')
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order_refund"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_refund_status"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order_refund"
      ADD CONSTRAINT "CHK_online_order_refund_status"
      CHECK ("status" IN ('requested','processing','succeeded','failed'))
    `);
  }
}
