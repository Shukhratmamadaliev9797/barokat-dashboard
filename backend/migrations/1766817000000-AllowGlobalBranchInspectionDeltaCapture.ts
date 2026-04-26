import { MigrationInterface, QueryRunner } from 'typeorm';

export class AllowGlobalBranchInspectionDeltaCapture1766817000000
  implements MigrationInterface
{
  name = 'AllowGlobalBranchInspectionDeltaCapture1766817000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_inventory_document_delta"
      ALTER COLUMN "inventory_document_line_id" DROP NOT NULL
    `);

    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION fn_capture_branch_inventory_document_delta()
      RETURNS TRIGGER
      AS $$
      DECLARE
        v_delta numeric(14,3);
        v_note text;
        v_moved_at timestamptz;
        v_source_type varchar(40);
        v_source_id integer;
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

        v_moved_at := COALESCE(NEW.last_movement_at, NEW."updatedAt", NOW());
        v_source_type := 'branch_inventory';
        v_source_id := NEW.id;

        SELECT
          CASE im.source_type
            WHEN 'sale' THEN 'branch_sale'
            WHEN 'sale_return' THEN 'branch_sale_return'
            WHEN 'branch_replenishment' THEN 'branch_replenishment'
            WHEN 'manual' THEN 'branch_manual'
            ELSE 'branch_inventory'
          END,
          im.source_id
        INTO v_source_type, v_source_id
        FROM inventory_movement im
        LEFT JOIN branch_sale_document bsd
          ON im.source_type = 'sale'
         AND bsd.id = im.source_id
         AND bsd.branch_id = NEW.branch_id
         AND bsd."isActive" = true
        LEFT JOIN branch_sale_return_document bsrd
          ON im.source_type = 'sale_return'
         AND bsrd.id = im.source_id
         AND bsrd.branch_id = NEW.branch_id
         AND bsrd."isActive" = true
        LEFT JOIN branch_replenishment_request brr
          ON im.source_type = 'branch_replenishment'
         AND brr.id = im.source_id
         AND brr.branch_id = NEW.branch_id
         AND brr."isActive" = true
        WHERE im."isActive" = true
          AND im.book_variant_id = NEW.book_variant_id
          AND COALESCE(im.moved_at, im."createdAt", NOW()) >= (v_moved_at - INTERVAL '10 minutes')
          AND COALESCE(im.moved_at, im."createdAt", NOW()) <= (v_moved_at + INTERVAL '1 minute')
          AND (
            (v_delta >= 0 AND im.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT'))
            OR
            (v_delta < 0 AND im.direction = 'OUT')
          )
          AND (
            (im.source_type = 'sale' AND bsd.id IS NOT NULL)
            OR (im.source_type = 'sale_return' AND bsrd.id IS NOT NULL)
            OR (im.source_type = 'branch_replenishment' AND brr.id IS NOT NULL)
            OR (
              im.source_type = 'manual'
              AND COALESCE(im."createdBy", '') = COALESCE(NEW."updatedBy", '')
            )
          )
        ORDER BY
          ABS(EXTRACT(EPOCH FROM (v_moved_at - COALESCE(im.moved_at, im."createdAt", NOW())))) ASC,
          im.id DESC
        LIMIT 1;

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
          COALESCE(v_source_type, 'branch_inventory'),
          COALESCE(v_source_id, NEW.id),
          v_moved_at,
          v_note,
          NOW(),
          NEW."updatedBy",
          NOW(),
          NEW."updatedBy",
          true
        FROM "branch_inventory_document" d
        LEFT JOIN LATERAL (
          SELECT x.id
          FROM "branch_inventory_document_line" x
          WHERE x.inventory_document_id = d.id
            AND x.book_variant_id = NEW.book_variant_id
            AND x."isActive" = true
          ORDER BY x.id DESC
          LIMIT 1
        ) l ON true
        WHERE d."isActive" = true
          AND d.status = 'in_progress'
          AND d.branch_id = NEW.branch_id;

        RETURN NEW;
      END;
      $$ LANGUAGE plpgsql;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE OR REPLACE FUNCTION fn_capture_branch_inventory_document_delta()
      RETURNS TRIGGER
      AS $$
      DECLARE
        v_delta numeric(14,3);
        v_note text;
        v_moved_at timestamptz;
        v_source_type varchar(40);
        v_source_id integer;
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

        v_moved_at := COALESCE(NEW.last_movement_at, NEW."updatedAt", NOW());
        v_source_type := 'branch_inventory';
        v_source_id := NEW.id;

        SELECT
          CASE im.source_type
            WHEN 'sale' THEN 'branch_sale'
            WHEN 'sale_return' THEN 'branch_sale_return'
            WHEN 'branch_replenishment' THEN 'branch_replenishment'
            WHEN 'manual' THEN 'branch_manual'
            ELSE 'branch_inventory'
          END,
          im.source_id
        INTO v_source_type, v_source_id
        FROM inventory_movement im
        LEFT JOIN branch_sale_document bsd
          ON im.source_type = 'sale'
         AND bsd.id = im.source_id
         AND bsd.branch_id = NEW.branch_id
         AND bsd."isActive" = true
        LEFT JOIN branch_sale_return_document bsrd
          ON im.source_type = 'sale_return'
         AND bsrd.id = im.source_id
         AND bsrd.branch_id = NEW.branch_id
         AND bsrd."isActive" = true
        LEFT JOIN branch_replenishment_request brr
          ON im.source_type = 'branch_replenishment'
         AND brr.id = im.source_id
         AND brr.branch_id = NEW.branch_id
         AND brr."isActive" = true
        WHERE im."isActive" = true
          AND im.book_variant_id = NEW.book_variant_id
          AND COALESCE(im.moved_at, im."createdAt", NOW()) >= (v_moved_at - INTERVAL '10 minutes')
          AND COALESCE(im.moved_at, im."createdAt", NOW()) <= (v_moved_at + INTERVAL '1 minute')
          AND (
            (v_delta >= 0 AND im.direction IN ('IN', 'RETURN_IN', 'ADJUSTMENT'))
            OR
            (v_delta < 0 AND im.direction = 'OUT')
          )
          AND (
            (im.source_type = 'sale' AND bsd.id IS NOT NULL)
            OR (im.source_type = 'sale_return' AND bsrd.id IS NOT NULL)
            OR (im.source_type = 'branch_replenishment' AND brr.id IS NOT NULL)
            OR (
              im.source_type = 'manual'
              AND COALESCE(im."createdBy", '') = COALESCE(NEW."updatedBy", '')
            )
          )
        ORDER BY
          ABS(EXTRACT(EPOCH FROM (v_moved_at - COALESCE(im.moved_at, im."createdAt", NOW())))) ASC,
          im.id DESC
        LIMIT 1;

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
          COALESCE(v_source_type, 'branch_inventory'),
          COALESCE(v_source_id, NEW.id),
          v_moved_at,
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
      DELETE FROM "branch_inventory_document_delta"
      WHERE "inventory_document_line_id" IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_inventory_document_delta"
      ALTER COLUMN "inventory_document_line_id" SET NOT NULL
    `);
  }
}
