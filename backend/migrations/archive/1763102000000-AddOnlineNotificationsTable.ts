import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineNotificationsTable1763102000000
  implements MigrationInterface
{
  name = 'AddOnlineNotificationsTable1763102000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_notification" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "client_id" integer,
        "order_id" integer,
        "category" character varying(40) NOT NULL DEFAULT 'system',
        "title" character varying(255) NOT NULL,
        "message" text,
        "is_read" boolean NOT NULL DEFAULT false,
        "read_at" TIMESTAMPTZ,
        "meta" jsonb,
        CONSTRAINT "PK_online_notification_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_online_notification_category" CHECK (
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
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_notification_client_unread"
      ON "online_notification" ("client_id", "is_read", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_notification_order_created"
      ON "online_notification" ("order_id", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_notification_order_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_notification_client_unread"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "online_notification"`);
  }
}
