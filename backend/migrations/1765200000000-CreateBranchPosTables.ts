import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateBranchPosTables1765200000000 implements MigrationInterface {
  name = 'CreateBranchPosTables1765200000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_document" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "document_number" VARCHAR(50) NOT NULL,
        "branch_id" INTEGER NOT NULL,
        "status" VARCHAR(30) NOT NULL DEFAULT 'draft',
        "sale_type" VARCHAR(40) NOT NULL DEFAULT 'retail_cash',
        "party_type" VARCHAR(20) NOT NULL DEFAULT 'none',
        "party_id" INTEGER,
        "currency" VARCHAR(4) NOT NULL DEFAULT 'UZS',
        "exchange_rate" NUMERIC(12,4) NOT NULL DEFAULT 1,
        "seller_id" INTEGER,
        "receipt_mode" VARCHAR(20),
        "payment_channel" VARCHAR(20),
        "wallet_currency" VARCHAR(4),
        "subtotal" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "discount_total" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "tax_total" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "grand_total" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "paid_total" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "debt_total" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "change_amount" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "notes" TEXT,
        "confirmed_at" TIMESTAMPTZ,
        "confirmed_by" VARCHAR(255),
        "archived_at" TIMESTAMPTZ,
        "archived_by" VARCHAR(255),
        "archive_note" TEXT,
        CONSTRAINT "CHK_branch_sale_document_status"
          CHECK ("status" IN ('draft', 'archived', 'confirmed', 'cancelled', 'returned_partial', 'returned_full')),
        CONSTRAINT "CHK_branch_sale_document_sale_type"
          CHECK ("sale_type" IN ('retail_cash', 'staff', 'customer_registered', 'supplier_wholesale')),
        CONSTRAINT "CHK_branch_sale_document_party_type"
          CHECK ("party_type" IN ('none', 'employee', 'customer', 'supplier')),
        CONSTRAINT "CHK_branch_sale_document_currency"
          CHECK ("currency" IN ('UZS', 'USD')),
        CONSTRAINT "CHK_branch_sale_document_receipt_mode"
          CHECK ("receipt_mode" IS NULL OR "receipt_mode" IN ('check', 'no_check')),
        CONSTRAINT "CHK_branch_sale_document_payment_channel"
          CHECK ("payment_channel" IS NULL OR "payment_channel" IN ('cash', 'terminal')),
        CONSTRAINT "CHK_branch_sale_document_wallet_currency"
          CHECK ("wallet_currency" IS NULL OR "wallet_currency" IN ('UZS', 'USD')),
        CONSTRAINT "FK_branch_sale_document_branch"
          FOREIGN KEY ("branch_id") REFERENCES "branch"("id"),
        CONSTRAINT "FK_branch_sale_document_seller"
          FOREIGN KEY ("seller_id") REFERENCES "user"("id")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_document_line" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "branch_sale_document_id" INTEGER NOT NULL,
        "book_variant_id" INTEGER NOT NULL,
        "barcode_snapshot" VARCHAR(255),
        "title_snapshot" VARCHAR(500),
        "quantity" INTEGER NOT NULL,
        "unit_price" NUMERIC(14,2) NOT NULL,
        "line_discount" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "line_total" NUMERIC(16,2) NOT NULL,
        "price_tier" VARCHAR(20) NOT NULL DEFAULT 'retail',
        "cost_price_fifo" NUMERIC(14,2),
        "profit_amount" NUMERIC(16,2),
        "is_returned" BOOLEAN NOT NULL DEFAULT false,
        "returned_quantity" INTEGER NOT NULL DEFAULT 0,
        "reserved_quantity" INTEGER NOT NULL DEFAULT 0,
        CONSTRAINT "CHK_branch_sale_document_line_price_tier"
          CHECK ("price_tier" IN ('retail', 'sale', 'wholesale', 'manual')),
        CONSTRAINT "FK_branch_sale_document_line_doc"
          FOREIGN KEY ("branch_sale_document_id")
          REFERENCES "branch_sale_document"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_payment_line" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "branch_sale_document_id" INTEGER NOT NULL,
        "method" VARCHAR(20) NOT NULL,
        "currency" VARCHAR(4) NOT NULL,
        "amount" NUMERIC(14,2) NOT NULL,
        "exchange_rate" NUMERIC(12,4) NOT NULL DEFAULT 1,
        "amount_in_uzs" NUMERIC(16,2) NOT NULL,
        "external_ref" VARCHAR(255),
        "notes" TEXT,
        CONSTRAINT "CHK_branch_sale_payment_line_method"
          CHECK ("method" IN ('CASH_UZS', 'CASH_USD', 'CARD', 'TRANSFER', 'DEBT_BOOK')),
        CONSTRAINT "CHK_branch_sale_payment_line_currency"
          CHECK ("currency" IN ('UZS', 'USD', 'CARD')),
        CONSTRAINT "FK_branch_sale_payment_line_doc"
          FOREIGN KEY ("branch_sale_document_id")
          REFERENCES "branch_sale_document"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_return_document" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "document_number" VARCHAR(50) NOT NULL,
        "branch_id" INTEGER NOT NULL,
        "branch_sale_document_id" INTEGER,
        "mode" VARCHAR(30) NOT NULL DEFAULT 'linked',
        "party_type" VARCHAR(20) NOT NULL DEFAULT 'none',
        "party_id" INTEGER,
        "currency" VARCHAR(4) NOT NULL DEFAULT 'UZS',
        "exchange_rate" NUMERIC(12,4) NOT NULL DEFAULT 1,
        "refund_total" NUMERIC(16,2) NOT NULL DEFAULT 0,
        "refund_method" VARCHAR(20),
        "status" VARCHAR(20) NOT NULL DEFAULT 'draft',
        "approved_by" VARCHAR(255),
        "reason" TEXT,
        CONSTRAINT "CHK_branch_sale_return_document_mode"
          CHECK ("mode" IN ('linked', 'unlinked_supervised')),
        CONSTRAINT "CHK_branch_sale_return_document_party_type"
          CHECK ("party_type" IN ('none', 'employee', 'customer', 'supplier')),
        CONSTRAINT "CHK_branch_sale_return_document_currency"
          CHECK ("currency" IN ('UZS', 'USD')),
        CONSTRAINT "CHK_branch_sale_return_document_status"
          CHECK ("status" IN ('draft', 'confirmed', 'cancelled')),
        CONSTRAINT "FK_branch_sale_return_document_branch"
          FOREIGN KEY ("branch_id") REFERENCES "branch"("id"),
        CONSTRAINT "FK_branch_sale_return_document_sale"
          FOREIGN KEY ("branch_sale_document_id")
          REFERENCES "branch_sale_document"("id") ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_sale_return_line" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "branch_sale_return_document_id" INTEGER NOT NULL,
        "branch_sale_document_line_id" INTEGER,
        "book_variant_id" INTEGER NOT NULL,
        "quantity" INTEGER NOT NULL,
        "refund_price" NUMERIC(14,2) NOT NULL,
        "refund_total" NUMERIC(16,2) NOT NULL,
        "restock_mode" VARCHAR(20) NOT NULL DEFAULT 'to_stock',
        CONSTRAINT "CHK_branch_sale_return_line_restock_mode"
          CHECK ("restock_mode" IN ('to_stock', 'writeoff')),
        CONSTRAINT "FK_branch_sale_return_line_doc"
          FOREIGN KEY ("branch_sale_return_document_id")
          REFERENCES "branch_sale_return_document"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_branch_sale_return_line_sale_line"
          FOREIGN KEY ("branch_sale_document_line_id")
          REFERENCES "branch_sale_document_line"("id") ON DELETE SET NULL
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_stock_movement" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR,
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "branch_id" INTEGER NOT NULL,
        "book_variant_id" INTEGER NOT NULL,
        "direction" VARCHAR(20) NOT NULL,
        "source_type" VARCHAR(30) NOT NULL,
        "source_id" INTEGER NOT NULL,
        "source_line_id" INTEGER,
        "quantity" NUMERIC(14,3) NOT NULL,
        "unit_cost" NUMERIC(12,2),
        "currency" VARCHAR(4) NOT NULL DEFAULT 'UZS',
        "exchange_rate" NUMERIC(12,4) NOT NULL DEFAULT 1,
        "amount_in_uzs" NUMERIC(16,2),
        "moved_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "notes" TEXT,
        CONSTRAINT "CHK_branch_stock_movement_direction"
          CHECK ("direction" IN ('IN', 'OUT', 'RETURN_IN', 'ADJUSTMENT')),
        CONSTRAINT "CHK_branch_stock_movement_source_type"
          CHECK ("source_type" IN ('branch_sale', 'branch_sale_return', 'branch_replenishment', 'branch_manual')),
        CONSTRAINT "CHK_branch_stock_movement_currency"
          CHECK ("currency" IN ('UZS', 'USD', 'CARD')),
        CONSTRAINT "FK_branch_stock_movement_branch"
          FOREIGN KEY ("branch_id") REFERENCES "branch"("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_active_created"
        ON "branch_sale_document" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_branch_date"
        ON "branch_sale_document" ("branch_id", "createdAt")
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
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_sale_document_branch_number_active"
        ON "branch_sale_document" ("branch_id", "document_number")
        WHERE ("deletedAt" IS NULL AND "isActive" = true)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_line_active_created"
        ON "branch_sale_document_line" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_line_doc"
        ON "branch_sale_document_line" ("branch_sale_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_document_line_variant"
        ON "branch_sale_document_line" ("book_variant_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_payment_line_active_created"
        ON "branch_sale_payment_line" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_payment_line_doc"
        ON "branch_sale_payment_line" ("branch_sale_document_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_document_active_created"
        ON "branch_sale_return_document" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_document_branch_date"
        ON "branch_sale_return_document" ("branch_id", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_document_status_date"
        ON "branch_sale_return_document" ("status", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_document_sale"
        ON "branch_sale_return_document" ("branch_sale_document_id")
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_sale_return_document_branch_number_active"
        ON "branch_sale_return_document" ("branch_id", "document_number")
        WHERE ("deletedAt" IS NULL AND "isActive" = true)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_line_active_created"
        ON "branch_sale_return_line" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_line_doc"
        ON "branch_sale_return_line" ("branch_sale_return_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_sale_return_line_variant"
        ON "branch_sale_return_line" ("book_variant_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_stock_movement_active_created"
        ON "branch_stock_movement" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_stock_movement_branch_moved"
        ON "branch_stock_movement" ("branch_id", "moved_at")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_stock_movement_variant_branch_moved"
        ON "branch_stock_movement" ("book_variant_id", "branch_id", "moved_at")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_stock_movement_source"
        ON "branch_stock_movement" ("source_type", "source_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_stock_movement_source"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_stock_movement_variant_branch_moved"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_stock_movement_branch_moved"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_stock_movement_active_created"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_return_line_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_return_line_doc"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_return_line_active_created"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ux_branch_sale_return_document_branch_number_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_return_document_sale"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_return_document_status_date"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_return_document_branch_date"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_return_document_active_created"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_payment_line_doc"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_payment_line_active_created"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_document_line_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_document_line_doc"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_document_line_active_created"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ux_branch_sale_document_branch_number_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_document_party"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_document_status_date"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_document_branch_date"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_sale_document_active_created"`);

    await queryRunner.query(`DROP TABLE IF EXISTS "branch_stock_movement"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_sale_return_line"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_sale_return_document"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_sale_payment_line"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_sale_document_line"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_sale_document"`);
  }
}
