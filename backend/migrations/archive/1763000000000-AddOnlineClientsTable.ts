import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineClientsTable1763000000000 implements MigrationInterface {
  name = 'AddOnlineClientsTable1763000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_client" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "telephone" character varying(50) NOT NULL,
        "verification_code" character varying(20),
        "customer_name" character varying(255) NOT NULL,
        "price_type" character varying(20) NOT NULL DEFAULT 'chakana',
        "district" character varying(120),
        "region" character varying(120),
        "google_token" text,
        "email" character varying(255),
        "google" character varying(255),
        "store_user" boolean NOT NULL DEFAULT false,
        "registered_at" TIMESTAMPTZ,
        CONSTRAINT "PK_online_client_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_online_client_price_type"
          CHECK ("price_type" IN ('chakana', 'ulgurji'))
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_online_client_telephone_active"
      ON "online_client" ("telephone")
      WHERE "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_client_email_active"
      ON "online_client" ("email", "isActive")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_client_active_created"
      ON "online_client" ("isActive", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_client_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_client_email_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_online_client_telephone_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "online_client"`);
  }
}

