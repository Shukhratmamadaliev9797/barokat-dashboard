import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchInspectionInventoryDocuments1766815000000
  implements MigrationInterface
{
  name = 'AddBranchInspectionInventoryDocuments1766815000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_inventory_document" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "document_number" character varying(50) NOT NULL,
        "status" character varying(20) NOT NULL DEFAULT 'in_progress',
        "branch_id" integer NOT NULL,
        "counted_at" TIMESTAMP WITH TIME ZONE NOT NULL,
        "responsible_user_id" integer,
        "responsible_name" character varying(255),
        "notes" text,
        "in_progress_started_at" TIMESTAMP WITH TIME ZONE,
        "snapshot_taken_at" TIMESTAMP WITH TIME ZONE,
        "last_recheck_at" TIMESTAMP WITH TIME ZONE,
        "recheck_required" boolean NOT NULL DEFAULT false,
        "confirmed_at" TIMESTAMP WITH TIME ZONE,
        "confirmed_by" character varying(255),
        CONSTRAINT "PK_branch_inventory_document_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'chk_branch_inventory_document_status'
        ) THEN
          ALTER TABLE "branch_inventory_document"
          ADD CONSTRAINT "chk_branch_inventory_document_status"
          CHECK (status IN ('in_progress', 'confirmed', 'cancelled'));
        END IF;
      END;
      $$;
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_inventory_document_number_active"
      ON "branch_inventory_document" ("document_number")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_status"
      ON "branch_inventory_document" ("status")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_branch"
      ON "branch_inventory_document" ("branch_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_counted_at"
      ON "branch_inventory_document" ("counted_at")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_snapshot_taken_at"
      ON "branch_inventory_document" ("snapshot_taken_at")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_inventory_document_line" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "inventory_document_id" integer NOT NULL,
        "book_variant_id" integer NOT NULL,
        "sku" character varying(100) NOT NULL,
        "title" character varying(255) NOT NULL,
        "unit" character varying(40),
        "system_quantity" integer NOT NULL DEFAULT 0,
        "counted_quantity" integer NOT NULL DEFAULT 0,
        "difference_quantity" integer NOT NULL DEFAULT 0,
        "unit_cost" numeric(12,2) NOT NULL DEFAULT 0,
        "difference_amount" numeric(14,2) NOT NULL DEFAULT 0,
        CONSTRAINT "PK_branch_inventory_document_line_id" PRIMARY KEY ("id"),
        CONSTRAINT "fk_branch_inventory_document_line_document"
          FOREIGN KEY ("inventory_document_id")
          REFERENCES "branch_inventory_document"("id")
          ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_line_document"
      ON "branch_inventory_document_line" ("inventory_document_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_line_variant"
      ON "branch_inventory_document_line" ("book_variant_id")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_inventory_document_delta" (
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
        "branch_inventory_id" integer,
        "branch_id" integer NOT NULL,
        "book_variant_id" integer NOT NULL,
        "delta_quantity" numeric(14,3) NOT NULL,
        "movement_direction" character varying(8) NOT NULL,
        "movement_source_type" character varying(40),
        "movement_source_id" integer,
        "moved_at" TIMESTAMP WITH TIME ZONE NOT NULL,
        "note" text,
        CONSTRAINT "PK_branch_inventory_document_delta_id" PRIMARY KEY ("id"),
        CONSTRAINT "fk_branch_inventory_document_delta_document"
          FOREIGN KEY ("inventory_document_id")
          REFERENCES "branch_inventory_document"("id")
          ON DELETE CASCADE,
        CONSTRAINT "fk_branch_inventory_document_delta_line"
          FOREIGN KEY ("inventory_document_line_id")
          REFERENCES "branch_inventory_document_line"("id")
          ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_delta_doc_line"
      ON "branch_inventory_document_delta" ("inventory_document_id", "inventory_document_line_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_delta_doc_moved"
      ON "branch_inventory_document_delta" ("inventory_document_id", "moved_at" DESC)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_document_delta_variant_moved"
      ON "branch_inventory_document_delta" ("branch_id", "book_variant_id", "moved_at" DESC)
    `);

    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION fn_capture_branch_inventory_document_delta()
      RETURNS TRIGGER
      AS $$
      DECLARE
        v_delta numeric(14,3);
        v_note text;
      BEGIN
        IF TG_OP = 'INSERT' THEN
          IF NEW."isActive" IS DISTINCT FROM true THEN
            RETURN NEW;
          END IF;

          v_delta := COALESCE(NEW.on_hand_quantity, 0);
          IF v_delta = 0 THEN
            RETURN NEW;
          END IF;

          v_note := CONCAT('auto-delta from branch_inventory insert#', NEW.id::text);
        ELSE
          IF NEW."isActive" IS DISTINCT FROM true THEN
            RETURN NEW;
          END IF;

          v_delta := COALESCE(NEW.on_hand_quantity, 0) - COALESCE(OLD.on_hand_quantity, 0);
          IF v_delta = 0 THEN
            RETURN NEW;
          END IF;

          v_note := CONCAT('auto-delta from branch_inventory update#', NEW.id::text);
        END IF;

        INSERT INTO "branch_inventory_document_delta" (
          "inventory_document_id",
          "inventory_document_line_id",
          "branch_inventory_id",
          "branch_id",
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
          NEW.branch_id,
          NEW.book_variant_id,
          v_delta,
          CASE WHEN v_delta >= 0 THEN 'IN' ELSE 'OUT' END,
          'branch_inventory',
          NEW.id,
          COALESCE(NEW.last_movement_at, NEW."updatedAt", NOW()),
          v_note,
          NOW(),
          NEW."updatedBy",
          NOW(),
          NEW."updatedBy",
          true
        FROM "branch_inventory_document" d
        INNER JOIN "branch_inventory_document_line" l
          ON l.inventory_document_id = d.id
         AND l.book_variant_id = NEW.book_variant_id
         AND l."isActive" = true
        WHERE d."isActive" = true
          AND d.status = 'in_progress'
          AND d.branch_id = NEW.branch_id;

        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `);

    await queryRunner.query(`
      DROP TRIGGER IF EXISTS trg_capture_branch_inventory_document_delta_insert
      ON "branch_inventory"
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_capture_branch_inventory_document_delta_insert
      AFTER INSERT ON "branch_inventory"
      FOR EACH ROW
      EXECUTE FUNCTION fn_capture_branch_inventory_document_delta()
    `);

    await queryRunner.query(`
      DROP TRIGGER IF EXISTS trg_capture_branch_inventory_document_delta_update
      ON "branch_inventory"
    `);

    await queryRunner.query(`
      CREATE TRIGGER trg_capture_branch_inventory_document_delta_update
      AFTER UPDATE OF on_hand_quantity, "isActive", "updatedAt", "updatedBy", last_movement_at
      ON "branch_inventory"
      FOR EACH ROW
      EXECUTE FUNCTION fn_capture_branch_inventory_document_delta()
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP TRIGGER IF EXISTS trg_capture_branch_inventory_document_delta_update
      ON "branch_inventory"
    `);

    await queryRunner.query(`
      DROP TRIGGER IF EXISTS trg_capture_branch_inventory_document_delta_insert
      ON "branch_inventory"
    `);

    await queryRunner.query(`
      DROP FUNCTION IF EXISTS fn_capture_branch_inventory_document_delta()
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_delta_variant_moved"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_delta_doc_moved"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_delta_doc_line"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "branch_inventory_document_delta"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_line_variant"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_line_document"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "branch_inventory_document_line"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_snapshot_taken_at"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_counted_at"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_branch"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_inventory_document_status"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_branch_inventory_document_number_active"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory_document"
      DROP CONSTRAINT IF EXISTS "chk_branch_inventory_document_status"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "branch_inventory_document"
    `);
  }
}
