import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExtendOnlineOrderRefundStatuses1766909000000
  implements MigrationInterface
{
  name = 'ExtendOnlineOrderRefundStatuses1766909000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order_refund"
      DROP CONSTRAINT IF EXISTS "CHK_online_order_refund_status"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order_refund"
      ADD CONSTRAINT "CHK_online_order_refund_status"
      CHECK ("status" IN ('requested','approved','received','paid','cancelled'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "online_order_refund"
      SET "status" = CASE
        WHEN "status" = 'received' THEN 'approved'
        WHEN "status" = 'paid' THEN 'approved'
        ELSE "status"
      END
      WHERE "status" IN ('received', 'paid')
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
}
