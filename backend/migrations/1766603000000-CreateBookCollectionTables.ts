import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBookCollectionTables1766603000000
  implements MigrationInterface
{
  name = 'CreateBookCollectionTables1766603000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_type t
          JOIN pg_namespace n ON n.oid = t.typnamespace
          WHERE t.typname = 'book_collection_item_type_enum'
            AND n.nspname = 'public'
        ) THEN
          CREATE TYPE "public"."book_collection_item_type_enum" AS ENUM('book', 'product');
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "book_collection" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "name" character varying(255) NOT NULL,
        "slug" character varying(255) NOT NULL,
        "description" text,
        "item_type" "public"."book_collection_item_type_enum" NOT NULL DEFAULT 'book',
        "starts_at" TIMESTAMPTZ,
        "ends_at" TIMESTAMPTZ,
        "sort_order" integer NOT NULL DEFAULT 0
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "book_collection_item" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "collection_id" integer NOT NULL,
        "book_variant_id" integer NOT NULL,
        "sort_order" integer NOT NULL DEFAULT 0,
        CONSTRAINT "fk_book_collection_item_collection"
          FOREIGN KEY ("collection_id")
          REFERENCES "book_collection"("id")
          ON DELETE CASCADE,
        CONSTRAINT "fk_book_collection_item_book_variant"
          FOREIGN KEY ("book_variant_id")
          REFERENCES "book_variant"("id")
          ON DELETE RESTRICT
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_book_collection_slug_active"
      ON "book_collection" ("slug")
      WHERE "isActive" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_collection_active_created"
      ON "book_collection" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_book_collection_item_collection_variant_active"
      ON "book_collection_item" ("collection_id", "book_variant_id")
      WHERE "isActive" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_collection_item_collection_active_sort"
      ON "book_collection_item" ("collection_id", "isActive", "sort_order")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_book_collection_item_collection_active_sort"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ux_book_collection_item_collection_variant_active"`,
    );
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_book_collection_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_book_collection_slug_active"`);

    await queryRunner.query(`DROP TABLE IF EXISTS "book_collection_item"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "book_collection"`);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM pg_type t
          JOIN pg_namespace n ON n.oid = t.typnamespace
          WHERE t.typname = 'book_collection_item_type_enum'
            AND n.nspname = 'public'
        ) THEN
          DROP TYPE "public"."book_collection_item_type_enum";
        END IF;
      END $$;
    `);
  }
}

