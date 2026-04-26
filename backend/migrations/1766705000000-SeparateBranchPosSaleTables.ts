import { MigrationInterface, QueryRunner } from 'typeorm';

export class SeparateBranchPosSaleTables1766705000000 implements MigrationInterface {
  name = 'SeparateBranchPosSaleTables1766705000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_document"
      (LIKE "sale_document" INCLUDING DEFAULTS INCLUDING GENERATED INCLUDING IDENTITY INCLUDING STORAGE)
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_document_line"
      (LIKE "sale_document_line" INCLUDING DEFAULTS INCLUDING GENERATED INCLUDING IDENTITY INCLUDING STORAGE)
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_payment_line"
      (LIKE "sale_payment_line" INCLUDING DEFAULTS INCLUDING GENERATED INCLUDING IDENTITY INCLUDING STORAGE)
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_return_document"
      (LIKE "sale_return_document" INCLUDING DEFAULTS INCLUDING GENERATED INCLUDING IDENTITY INCLUDING STORAGE)
    `);
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_return_line"
      (LIKE "sale_return_line" INCLUDING DEFAULTS INCLUDING GENERATED INCLUDING IDENTITY INCLUDING STORAGE)
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_document' AND column_name = 'branch_id'
        ) AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_document' AND column_name = 'warehouse_id'
        ) THEN
          ALTER TABLE "branch_sale_document" ADD COLUMN "warehouse_id" integer;
          UPDATE "branch_sale_document" SET "warehouse_id" = "branch_id" WHERE "warehouse_id" IS NULL;
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_document_line' AND column_name = 'branch_sale_document_id'
        ) AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_document_line' AND column_name = 'sale_document_id'
        ) THEN
          ALTER TABLE "branch_sale_document_line" ADD COLUMN "sale_document_id" integer;
          UPDATE "branch_sale_document_line"
          SET "sale_document_id" = "branch_sale_document_id"
          WHERE "sale_document_id" IS NULL;
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_payment_line' AND column_name = 'branch_sale_document_id'
        ) AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_payment_line' AND column_name = 'sale_document_id'
        ) THEN
          ALTER TABLE "branch_sale_payment_line" ADD COLUMN "sale_document_id" integer;
          UPDATE "branch_sale_payment_line"
          SET "sale_document_id" = "branch_sale_document_id"
          WHERE "sale_document_id" IS NULL;
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_return_document' AND column_name = 'branch_sale_document_id'
        ) AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_return_document' AND column_name = 'sale_document_id'
        ) THEN
          ALTER TABLE "branch_sale_return_document" ADD COLUMN "sale_document_id" integer;
          UPDATE "branch_sale_return_document"
          SET "sale_document_id" = "branch_sale_document_id"
          WHERE "sale_document_id" IS NULL;
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_return_line' AND column_name = 'branch_sale_return_document_id'
        ) AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_return_line' AND column_name = 'sale_return_document_id'
        ) THEN
          ALTER TABLE "branch_sale_return_line" ADD COLUMN "sale_return_document_id" integer;
          UPDATE "branch_sale_return_line"
          SET "sale_return_document_id" = "branch_sale_return_document_id"
          WHERE "sale_return_document_id" IS NULL;
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_return_line' AND column_name = 'branch_sale_document_line_id'
        ) AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name = 'branch_sale_return_line' AND column_name = 'sale_document_line_id'
        ) THEN
          ALTER TABLE "branch_sale_return_line" ADD COLUMN "sale_document_line_id" integer;
          UPDATE "branch_sale_return_line"
          SET "sale_document_line_id" = "branch_sale_document_line_id"
          WHERE "sale_document_line_id" IS NULL;
        END IF;
      END $$;
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_status_date"
      ON "branch_sale_document" ("status", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_party"
      ON "branch_sale_document" ("party_type", "party_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_line_doc"
      ON "branch_sale_document_line" ("sale_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_line_variant"
      ON "branch_sale_document_line" ("book_variant_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_payment_line_doc"
      ON "branch_sale_payment_line" ("sale_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_document_sale"
      ON "branch_sale_return_document" ("sale_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_document_status_date"
      ON "branch_sale_return_document" ("status", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_line_doc"
      ON "branch_sale_return_line" ("sale_return_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_line_variant"
      ON "branch_sale_return_line" ("book_variant_id")
    `);
  }

  public async down(): Promise<void> {
    // Intentionally no-op to avoid accidental data loss in production environments.
  }
}

