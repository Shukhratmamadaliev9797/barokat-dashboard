import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineOrdersTables1763100000000 implements MigrationInterface {
  name = 'AddOnlineOrdersTables1763100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_order" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "order_number" character varying(50) NOT NULL,
        "client_id" integer,
        "status" character varying(30) NOT NULL DEFAULT 'submitted',
        "customer_name" character varying(255) NOT NULL,
        "phone" character varying(50),
        "email" character varying(255),
        "region" character varying(150) NOT NULL,
        "district" character varying(150) NOT NULL,
        "address_line" character varying(500) NOT NULL,
        "notes" text,
        "subtotal" numeric(14,2) NOT NULL DEFAULT 0,
        "delivery_fee" numeric(14,2) NOT NULL DEFAULT 0,
        "total" numeric(14,2) NOT NULL DEFAULT 0,
        "currency" character varying(10) NOT NULL DEFAULT 'UZS',
        "checked_by_user_id" character varying(255),
        "checked_at" TIMESTAMPTZ,
        "payment_provider" character varying(100),
        "payment_reference" character varying(255),
        "paid_at" TIMESTAMPTZ,
        "rejected_at" TIMESTAMPTZ,
        "rejection_reason" text,
        CONSTRAINT "PK_online_order_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_online_order_status" CHECK ("status" IN ('submitted','checked','payment_pending','sold','rejected','cancelled'))
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_order_line" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "order_id" integer NOT NULL,
        "book_variant_id" integer NOT NULL,
        "title_snapshot" character varying(500),
        "quantity" integer NOT NULL,
        "unit_price" numeric(14,2) NOT NULL,
        "line_total" numeric(14,2) NOT NULL,
        CONSTRAINT "PK_online_order_line_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_online_order_line_order" FOREIGN KEY ("order_id") REFERENCES "online_order"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_online_order_number_active"
      ON "online_order" ("order_number")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_status_created"
      ON "online_order" ("status", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_client_status"
      ON "online_order" ("client_id", "status")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_line_order"
      ON "online_order_line" ("order_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_line_variant"
      ON "online_order_line" ("book_variant_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_order_line_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_order_line_order"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_order_client_status"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_online_order_status_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_online_order_number_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "online_order_line"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "online_order"`);
  }
}
