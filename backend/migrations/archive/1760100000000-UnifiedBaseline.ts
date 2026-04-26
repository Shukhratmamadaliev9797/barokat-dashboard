import type { MigrationInterface, QueryRunner } from 'typeorm';

export class UnifiedBaseline1760100000000 implements MigrationInterface {
  name = 'UnifiedBaseline1760100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Build schema from current entity metadata (single-source baseline).
    await queryRunner.connection.synchronize(false);

    // Used by barcode auto-generation helper.
    await queryRunner.query(`
      CREATE SEQUENCE IF NOT EXISTS book_variant_auto_barcode_seq
      START 1 INCREMENT 1 MINVALUE 1
    `);

    // Raw-SQL table used by supplier payment flow.
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "supplier_payment" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "document_number" character varying(50) NOT NULL,
        "supplier_id" integer NOT NULL,
        "payment_date" TIMESTAMPTZ NOT NULL,
        "exchange_rate" numeric(12,4) NOT NULL DEFAULT 1,
        "status" character varying(20) NOT NULL DEFAULT 'draft',
        "notes" text,
        "confirmed_at" TIMESTAMPTZ,
        "confirmed_by" character varying(255),
        CONSTRAINT "PK_supplier_payment_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_supplier_payment_status" CHECK ("status" IN ('draft', 'confirmed', 'cancelled'))
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_supplier_payment_document_number_active"
      ON "supplier_payment" ("document_number")
      WHERE "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_payment_supplier_id"
      ON "supplier_payment" ("supplier_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_payment_date"
      ON "supplier_payment" ("payment_date")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_payment_status"
      ON "supplier_payment" ("status")
    `);
  }

  public async down(_queryRunner: QueryRunner): Promise<void> {
    // Intentionally no-op for baseline migration.
  }
}
