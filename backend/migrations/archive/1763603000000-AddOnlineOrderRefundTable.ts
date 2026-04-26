import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineOrderRefundTable1763603000000
  implements MigrationInterface
{
  name = 'AddOnlineOrderRefundTable1763603000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_order_refund" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" integer,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" integer,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" integer,
        "isActive" boolean NOT NULL DEFAULT true,
        "order_id" integer NOT NULL,
        "amount" numeric(14,2) NOT NULL,
        "status" character varying(30) NOT NULL DEFAULT 'requested',
        "provider" character varying(100),
        "payment_reference" character varying(255),
        "provider_refund_reference" character varying(255),
        "reason" text,
        "processed_at" TIMESTAMP WITH TIME ZONE,
        "failed_at" TIMESTAMP WITH TIME ZONE,
        "failure_reason" text,
        CONSTRAINT "PK_online_order_refund_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_online_order_refund_status"
          CHECK ("status" IN ('requested','processing','succeeded','failed'))
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_refund_order"
      ON "online_order_refund" ("order_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_refund_status_created"
      ON "online_order_refund" ("status", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_order_refund_status_created"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_order_refund_order"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "online_order_refund"
    `);
  }
}

