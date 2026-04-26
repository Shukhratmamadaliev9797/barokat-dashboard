import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOnlineDiscountTable1766901000000
  implements MigrationInterface
{
  name = 'CreateOnlineDiscountTable1766901000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_type WHERE typname = 'online_discount_discount_type_enum'
        ) THEN
          CREATE TYPE "online_discount_discount_type_enum" AS ENUM ('percent', 'fixed_amount', 'fixed_price');
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_discount" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "book_variant_id" integer NOT NULL,
        "name" character varying(255),
        "description" text,
        "discount_type" "online_discount_discount_type_enum" NOT NULL,
        "discount_value" numeric(12,2) NOT NULL,
        "starts_at" TIMESTAMP WITH TIME ZONE,
        "ends_at" TIMESTAMP WITH TIME ZONE,
        "priority" integer NOT NULL DEFAULT 0,
        CONSTRAINT "PK_online_discount_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_discount_variant_active_window"
      ON "online_discount" ("book_variant_id", "isActive", "starts_at", "ends_at")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_discount_active_priority_created"
      ON "online_discount" ("isActive", "priority", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_discount_active_priority_created"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_discount_variant_active_window"
    `);
    await queryRunner.query(`
      DROP TABLE IF EXISTS "online_discount"
    `);
    await queryRunner.query(`
      DROP TYPE IF EXISTS "online_discount_discount_type_enum"
    `);
  }
}
