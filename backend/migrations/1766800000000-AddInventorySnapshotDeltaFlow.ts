import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddInventorySnapshotDeltaFlow1766800000000
  implements MigrationInterface
{
  name = 'AddInventorySnapshotDeltaFlow1766800000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      DECLARE
        constraint_name text;
      BEGIN
        FOR constraint_name IN
          SELECT con.conname
          FROM pg_constraint con
          INNER JOIN pg_class rel ON rel.oid = con.conrelid
          WHERE rel.relname = 'inventory_document'
            AND con.contype = 'c'
            AND pg_get_constraintdef(con.oid) ILIKE '%status%'
        LOOP
          EXECUTE format(
            'ALTER TABLE "inventory_document" DROP CONSTRAINT IF EXISTS %I',
            constraint_name
          );
        END LOOP;
      END;
      $$;
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_document"
      ADD CONSTRAINT "chk_inventory_document_status"
      CHECK (status IN ('draft', 'in_progress', 'confirmed', 'cancelled'))
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_document"
      ADD COLUMN IF NOT EXISTS "in_progress_started_at" TIMESTAMP WITH TIME ZONE,
      ADD COLUMN IF NOT EXISTS "snapshot_taken_at" TIMESTAMP WITH TIME ZONE,
      ADD COLUMN IF NOT EXISTS "last_recheck_at" TIMESTAMP WITH TIME ZONE,
      ADD COLUMN IF NOT EXISTS "recheck_required" boolean NOT NULL DEFAULT false
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_snapshot_taken_at"
      ON "inventory_document" ("snapshot_taken_at")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "inventory_document_delta" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "inventory_document_id" integer NOT NULL,
        "inventory_document_line_id" integer NOT NULL,
        "stock_movement_id" integer NOT NULL,
        "warehouse_id" integer NOT NULL,
        "book_variant_id" integer NOT NULL,
        "delta_quantity" numeric(14,3) NOT NULL,
        "movement_direction" character varying(8) NOT NULL,
        "movement_source_type" character varying(40),
        "movement_source_id" integer,
        "moved_at" TIMESTAMP WITH TIME ZONE NOT NULL,
        "note" text,
        CONSTRAINT "PK_inventory_document_delta_id" PRIMARY KEY ("id"),
        CONSTRAINT "uq_inventory_document_delta_doc_movement_line"
          UNIQUE ("inventory_document_id", "stock_movement_id", "inventory_document_line_id"),
        CONSTRAINT "fk_inventory_document_delta_document"
          FOREIGN KEY ("inventory_document_id")
          REFERENCES "inventory_document"("id")
          ON DELETE CASCADE,
        CONSTRAINT "fk_inventory_document_delta_line"
          FOREIGN KEY ("inventory_document_line_id")
          REFERENCES "inventory_document_line"("id")
          ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_delta_doc_line"
      ON "inventory_document_delta" ("inventory_document_id", "inventory_document_line_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_delta_doc_moved"
      ON "inventory_document_delta" ("inventory_document_id", "moved_at" DESC)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_inventory_document_delta_variant_moved"
      ON "inventory_document_delta" ("warehouse_id", "book_variant_id", "moved_at" DESC)
    `);

    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION fn_capture_inventory_document_delta_from_stock_movement()
      RETURNS TRIGGER
      AS $$
      BEGIN
        IF NEW."isActive" IS DISTINCT FROM true THEN
          RETURN NEW;
        END IF;

        IF NEW.source_type = 'inventory_document' THEN
          RETURN NEW;
        END IF;

        INSERT INTO "inventory_document_delta" (
          "inventory_document_id",
          "inventory_document_line_id",
          "stock_movement_id",
          "warehouse_id",
          "book_variant_id",
          "delta_quantity",
          "movement_direction",
          "movement_source_type",
          "movement_source_id",
          "moved_at",
          "note",
          "createdAt",
          "createdBy",
          "updatedAt",
          "updatedBy",
          "isActive"
        )
        SELECT
          d.id,
          l.id,
          NEW.id,
          NEW.warehouse_id,
          NEW.book_variant_id,
          CASE
            WHEN NEW.direction = 'IN' THEN NEW.quantity
            ELSE (-1 * NEW.quantity)
          END,
          NEW.direction,
          NEW.source_type,
          NEW.source_id,
          NEW.moved_at,
          CONCAT('auto-delta from stock_movement#', NEW.id::text),
          NOW(),
          NEW."createdBy",
          NOW(),
          NEW."createdBy",
          true
        FROM "inventory_document" d
        INNER JOIN "inventory_document_line" l
          ON l.inventory_document_id = d.id
         AND l.book_variant_id = NEW.book_variant_id
         AND l."isActive" = true
        WHERE d."isActive" = true
          AND d.status = 'in_progress'
          AND d.warehouse_id = NEW.warehouse_id
        ON CONFLICT ("inventory_document_id", "stock_movement_id", "inventory_document_line_id")
        DO NOTHING;

        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `);

    await queryRunner.query(`
      DROP TRIGGER IF EXISTS trg_capture_inventory_document_delta_from_stock_movement
      ON "stock_movement"
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_capture_inventory_document_delta_from_stock_movement
      AFTER INSERT ON "stock_movement"
      FOR EACH ROW
      EXECUTE FUNCTION fn_capture_inventory_document_delta_from_stock_movement()
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TRIGGER IF EXISTS trg_capture_inventory_document_delta_from_stock_movement
      ON "stock_movement"
    `);

    await queryRunner.query(`
      DROP FUNCTION IF EXISTS fn_capture_inventory_document_delta_from_stock_movement()
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_inventory_document_delta_variant_moved"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_inventory_document_delta_doc_moved"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_inventory_document_delta_doc_line"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "inventory_document_delta"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_inventory_document_snapshot_taken_at"
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_document"
      DROP COLUMN IF EXISTS "recheck_required",
      DROP COLUMN IF EXISTS "last_recheck_at",
      DROP COLUMN IF EXISTS "snapshot_taken_at",
      DROP COLUMN IF EXISTS "in_progress_started_at"
    `);

    await queryRunner.query(`
      DO $$
      DECLARE
        constraint_name text;
      BEGIN
        FOR constraint_name IN
          SELECT con.conname
          FROM pg_constraint con
          INNER JOIN pg_class rel ON rel.oid = con.conrelid
          WHERE rel.relname = 'inventory_document'
            AND con.contype = 'c'
            AND pg_get_constraintdef(con.oid) ILIKE '%status%'
        LOOP
          EXECUTE format(
            'ALTER TABLE "inventory_document" DROP CONSTRAINT IF EXISTS %I',
            constraint_name
          );
        END LOOP;
      END;
      $$;
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_document"
      ADD CONSTRAINT "chk_inventory_document_status"
      CHECK (status IN ('draft', 'confirmed', 'cancelled'))
    `);
  }
}
