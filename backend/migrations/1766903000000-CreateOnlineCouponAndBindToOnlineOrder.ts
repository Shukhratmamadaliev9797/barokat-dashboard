import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOnlineCouponAndBindToOnlineOrder1766903000000
  implements MigrationInterface
{
  name = 'CreateOnlineCouponAndBindToOnlineOrder1766903000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_type WHERE typname = 'online_coupon_discount_type_enum'
        ) THEN
          CREATE TYPE "online_coupon_discount_type_enum" AS ENUM ('percent', 'fixed_amount');
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_type WHERE typname = 'online_coupon_usage_status_enum'
        ) THEN
          CREATE TYPE "online_coupon_usage_status_enum" AS ENUM ('applied', 'released');
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_coupon" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "code" character varying(64) NOT NULL,
        "normalized_code" character varying(64) NOT NULL,
        "name" character varying(255),
        "discount_type" "online_coupon_discount_type_enum" NOT NULL,
        "discount_value" numeric(12,2) NOT NULL,
        "max_discount_amount" numeric(12,2),
        "min_order_amount" numeric(14,2),
        "usage_limit" integer,
        "per_client_limit" integer,
        "starts_at" TIMESTAMP WITH TIME ZONE,
        "ends_at" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_online_coupon_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_online_coupon_normalized_code"
      ON "online_coupon" ("normalized_code")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_coupon_active_window"
      ON "online_coupon" ("isActive", "starts_at", "ends_at", "createdAt")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_coupon_usage" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "coupon_id" integer NOT NULL,
        "order_id" integer,
        "client_id" integer,
        "customer_phone" character varying(50),
        "customer_email" character varying(255),
        "code_snapshot" character varying(64) NOT NULL,
        "discount_amount" numeric(12,2) NOT NULL,
        "subtotal_snapshot" numeric(14,2) NOT NULL,
        "total_snapshot" numeric(14,2) NOT NULL,
        "status" "online_coupon_usage_status_enum" NOT NULL DEFAULT 'applied',
        "released_reason" character varying(255),
        "released_at" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_online_coupon_usage_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_online_coupon_usage_coupon" FOREIGN KEY ("coupon_id") REFERENCES "online_coupon"("id") ON DELETE RESTRICT,
        CONSTRAINT "FK_online_coupon_usage_order" FOREIGN KEY ("order_id") REFERENCES "online_order"("id") ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_coupon_usage_coupon_status_created"
      ON "online_coupon_usage" ("coupon_id", "status", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_coupon_usage_coupon_client_status"
      ON "online_coupon_usage" ("coupon_id", "client_id", "status")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_coupon_usage_coupon_phone_status"
      ON "online_coupon_usage" ("coupon_id", "customer_phone", "status")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_coupon_usage_coupon_email_status"
      ON "online_coupon_usage" ("coupon_id", "customer_email", "status")
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_online_coupon_usage_order_active"
      ON "online_coupon_usage" ("order_id")
      WHERE "order_id" IS NOT NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      ADD COLUMN IF NOT EXISTS "total_before_coupon" numeric(14,2) NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "coupon_discount_amount" numeric(14,2) NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS "coupon_id" integer,
      ADD COLUMN IF NOT EXISTS "coupon_code" character varying(64),
      ADD COLUMN IF NOT EXISTS "coupon_discount_type" character varying(20),
      ADD COLUMN IF NOT EXISTS "coupon_discount_value" numeric(12,2)
    `);

    await queryRunner.query(`
      UPDATE "online_order"
      SET "total_before_coupon" = COALESCE("total", 0)
      WHERE "total_before_coupon" = 0
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_order_coupon_id"
      ON "online_order" ("coupon_id")
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'FK_online_order_coupon'
        ) THEN
          ALTER TABLE "online_order"
          ADD CONSTRAINT "FK_online_order_coupon"
          FOREIGN KEY ("coupon_id") REFERENCES "online_coupon"("id")
          ON DELETE SET NULL;
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP CONSTRAINT IF EXISTS "FK_online_order_coupon"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_order_coupon_id"
    `);

    await queryRunner.query(`
      ALTER TABLE "online_order"
      DROP COLUMN IF EXISTS "coupon_discount_value",
      DROP COLUMN IF EXISTS "coupon_discount_type",
      DROP COLUMN IF EXISTS "coupon_code",
      DROP COLUMN IF EXISTS "coupon_id",
      DROP COLUMN IF EXISTS "coupon_discount_amount",
      DROP COLUMN IF EXISTS "total_before_coupon"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_online_coupon_usage_order_active"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_coupon_usage_coupon_email_status"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_coupon_usage_coupon_phone_status"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_coupon_usage_coupon_client_status"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_coupon_usage_coupon_status_created"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "online_coupon_usage"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_coupon_active_window"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_online_coupon_normalized_code"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "online_coupon"
    `);

    await queryRunner.query(`
      DROP TYPE IF EXISTS "online_coupon_usage_status_enum"
    `);
    await queryRunner.query(`
      DROP TYPE IF EXISTS "online_coupon_discount_type_enum"
    `);
  }
}
