import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveDraftStatusFromInventoryDocument1766801000000
  implements MigrationInterface
{
  name = 'RemoveDraftStatusFromInventoryDocument1766801000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "inventory_document"
      SET status = 'in_progress',
          in_progress_started_at = COALESCE(in_progress_started_at, NOW()),
          snapshot_taken_at = COALESCE(snapshot_taken_at, NOW()),
          "updatedAt" = NOW()
      WHERE status = 'draft'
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
      ALTER COLUMN status SET DEFAULT 'in_progress'
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_document"
      ADD CONSTRAINT "chk_inventory_document_status"
      CHECK (status IN ('in_progress', 'confirmed', 'cancelled'))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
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
      ALTER COLUMN status SET DEFAULT 'draft'
    `);

    await queryRunner.query(`
      ALTER TABLE "inventory_document"
      ADD CONSTRAINT "chk_inventory_document_status"
      CHECK (status IN ('draft', 'in_progress', 'confirmed', 'cancelled'))
    `);
  }
}
