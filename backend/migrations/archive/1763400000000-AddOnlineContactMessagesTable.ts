import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineContactMessagesTable1763400000000
  implements MigrationInterface
{
  name = 'AddOnlineContactMessagesTable1763400000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_contact_message" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "client_id" integer,
        "customer_name" character varying(255) NOT NULL,
        "telephone" character varying(30),
        "email" character varying(255),
        "message" text NOT NULL,
        "status" character varying(20) NOT NULL DEFAULT 'new',
        "read_by_user_id" character varying(255),
        "read_at" TIMESTAMPTZ,
        CONSTRAINT "PK_online_contact_message_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_online_contact_message_status" CHECK (
          "status" IN ('new', 'read', 'closed')
        )
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_contact_message_status_created"
      ON "online_contact_message" ("status", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_contact_message_client_created"
      ON "online_contact_message" ("client_id", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_online_contact_message_client_created"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_online_contact_message_status_created"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "online_contact_message"`);
  }
}
