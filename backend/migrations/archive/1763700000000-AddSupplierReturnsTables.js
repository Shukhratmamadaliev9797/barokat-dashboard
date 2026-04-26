module.exports = class AddSupplierReturnsTables1763700000000 {
  name = 'AddSupplierReturnsTables1763700000000';

  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "supplier_return" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "document_number" character varying(40) NOT NULL,
        "supplier_id" integer NOT NULL,
        "warehouse_name" character varying(120) NOT NULL DEFAULT 'Asosiy ombor',
        "payment_type" character varying(20) NOT NULL,
        "return_date" TIMESTAMP WITH TIME ZONE NOT NULL,
        "exchange_rate" numeric(12,4),
        "status" character varying(20) NOT NULL DEFAULT 'draft',
        "total_amount" numeric(14,2) NOT NULL DEFAULT '0',
        "notes" text,
        "confirmed_at" TIMESTAMP WITH TIME ZONE,
        "confirmed_by" character varying(120),
        CONSTRAINT "PK_supplier_return_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_supplier_return_status" CHECK ("status" IN ('draft', 'confirmed', 'cancelled')),
        CONSTRAINT "CHK_supplier_return_payment_type" CHECK ("payment_type" IN ('SOM', 'DOLLAR', 'KARTA'))
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_supplier_return_doc_no_active"
      ON "supplier_return" ("document_number")
      WHERE "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_return_supplier_status"
      ON "supplier_return" ("supplier_id", "status")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_return_active_created"
      ON "supplier_return" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "supplier_return_line" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "supplier_return_id" integer NOT NULL,
        "book_variant_id" integer,
        "product_name" character varying(400) NOT NULL,
        "unit" character varying(50),
        "quantity" numeric(14,3) NOT NULL DEFAULT '0',
        "price" numeric(14,2) NOT NULL DEFAULT '0',
        "line_total" numeric(14,2) NOT NULL DEFAULT '0',
        CONSTRAINT "PK_supplier_return_line_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_supplier_return_line_doc"
          FOREIGN KEY ("supplier_return_id") REFERENCES "supplier_return"("id")
          ON DELETE CASCADE ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_return_line_doc"
      ON "supplier_return_line" ("supplier_return_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_return_line_variant"
      ON "supplier_return_line" ("book_variant_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_supplier_return_line_active_created"
      ON "supplier_return_line" ("isActive", "createdAt")
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_return_line_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_return_line_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_return_line_doc"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "supplier_return_line"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_return_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_return_supplier_status"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_supplier_return_doc_no_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "supplier_return"`);
  }
};

