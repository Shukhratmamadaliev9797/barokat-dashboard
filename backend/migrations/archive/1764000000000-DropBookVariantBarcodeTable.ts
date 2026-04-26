import { MigrationInterface, QueryRunner } from 'typeorm';

export class DropBookVariantBarcodeTable1764000000000 implements MigrationInterface {
  name = 'DropBookVariantBarcodeTable1764000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "book_variant_barcode"`);
    await queryRunner.query(`DROP SEQUENCE IF EXISTS "book_variant_barcode_id_seq"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "book_variant_barcode" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "book_variant_id" integer NOT NULL,
        "barcode" character varying(32) NOT NULL,
        "barcode_type" character varying(30),
        CONSTRAINT "PK_book_variant_barcode_id" PRIMARY KEY ("id"),
        CONSTRAINT "ux_book_variant_barcode_variant_barcode" UNIQUE ("book_variant_id", "barcode")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_variant_barcode_variant"
      ON "book_variant_barcode" ("book_variant_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_variant_barcode_active_created"
      ON "book_variant_barcode" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_book_variant_barcode_barcode_active"
      ON "book_variant_barcode" ("barcode")
      WHERE "isActive" = true
    `);
  }
}
