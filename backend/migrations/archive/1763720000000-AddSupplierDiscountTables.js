module.exports = class AddSupplierDiscountTables1763720000000 {
  name = 'AddSupplierDiscountTables1763720000000';

  async up(queryRunner) {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "supplier_discount" (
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
        "purchase_receipt_id" integer NOT NULL,
        "warehouse_name" character varying(120) NOT NULL DEFAULT 'Asosiy ombor',
        "discount_date" TIMESTAMP WITH TIME ZONE NOT NULL,
        "purchase_currency" character varying(10) NOT NULL DEFAULT 'UZS',
        "exchange_rate" numeric(12,4),
        "discount_percent" numeric(7,3) NOT NULL DEFAULT '0',
        "old_total_amount" numeric(14,2) NOT NULL DEFAULT '0',
        "new_total_amount" numeric(14,2) NOT NULL DEFAULT '0',
        "discount_amount" numeric(14,2) NOT NULL DEFAULT '0',
        "status" character varying(20) NOT NULL DEFAULT 'confirmed',
        "notes" text,
        "confirmed_at" TIMESTAMP WITH TIME ZONE,
        "confirmed_by" character varying(120),
        CONSTRAINT "PK_supplier_discount_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_supplier_discount_status" CHECK ("status" IN ('confirmed', 'cancelled'))
      )
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_supplier_discount_doc_no_active"
      ON "supplier_discount" ("document_number")
      WHERE "isActive" = true
    `);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "ix_supplier_discount_supplier_status" ON "supplier_discount" ("supplier_id", "status")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "ix_supplier_discount_receipt" ON "supplier_discount" ("purchase_receipt_id")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "ix_supplier_discount_active_created" ON "supplier_discount" ("isActive", "createdAt")`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "supplier_discount_line" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "supplier_discount_id" integer NOT NULL,
        "book_variant_id" integer,
        "product_name" character varying(400) NOT NULL,
        "unit" character varying(50),
        "quantity" numeric(14,3) NOT NULL DEFAULT '0',
        "old_price" numeric(14,2) NOT NULL DEFAULT '0',
        "new_price" numeric(14,2) NOT NULL DEFAULT '0',
        "old_line_total" numeric(14,2) NOT NULL DEFAULT '0',
        "new_line_total" numeric(14,2) NOT NULL DEFAULT '0',
        CONSTRAINT "PK_supplier_discount_line_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_supplier_discount_line_doc"
          FOREIGN KEY ("supplier_discount_id") REFERENCES "supplier_discount"("id")
          ON DELETE CASCADE ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "ix_supplier_discount_line_doc" ON "supplier_discount_line" ("supplier_discount_id")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "ix_supplier_discount_line_variant" ON "supplier_discount_line" ("book_variant_id")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "ix_supplier_discount_line_active_created" ON "supplier_discount_line" ("isActive", "createdAt")`);

    await queryRunner.query(`ALTER TABLE financial_transaction DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type"`);
    await queryRunner.query(`ALTER TABLE financial_transaction DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_type"`);
    await queryRunner.query(`
      ALTER TABLE financial_transaction
      ADD CONSTRAINT "CHK_financial_transaction_reference_type"
      CHECK (
        reference_type IS NULL OR reference_type IN (
          'purchase_receipt', 'supplier_payment', 'supplier_return', 'sale', 'sale_return', 'supplier_discount'
        )
      )
    `);
    await queryRunner.query(`
      ALTER TABLE financial_transaction
      ADD CONSTRAINT "CHK_financial_transaction_type"
      CHECK (
        type IN ('KIRIM', 'SUPPLIER_PAYMENT', 'CUSTOMER_PAYMENT', 'SALE', 'ADJUSTMENT', 'SUPPLIER_DISCOUNT')
      )
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`ALTER TABLE financial_transaction DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type"`);
    await queryRunner.query(`ALTER TABLE financial_transaction DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_type"`);
    await queryRunner.query(`
      ALTER TABLE financial_transaction
      ADD CONSTRAINT "CHK_financial_transaction_reference_type"
      CHECK (
        reference_type IS NULL OR reference_type IN (
          'purchase_receipt', 'supplier_payment', 'supplier_return', 'sale', 'sale_return'
        )
      )
    `);
    await queryRunner.query(`
      ALTER TABLE financial_transaction
      ADD CONSTRAINT "CHK_financial_transaction_type"
      CHECK (
        type IN ('KIRIM', 'SUPPLIER_PAYMENT', 'CUSTOMER_PAYMENT', 'SALE', 'ADJUSTMENT')
      )
    `);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_discount_line_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_discount_line_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_discount_line_doc"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "supplier_discount_line"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_discount_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_discount_receipt"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_supplier_discount_supplier_status"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_supplier_discount_doc_no_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "supplier_discount"`);
  }
};
