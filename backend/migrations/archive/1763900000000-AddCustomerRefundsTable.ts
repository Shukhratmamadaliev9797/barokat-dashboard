import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCustomerRefundsTable1763900000000 implements MigrationInterface {
  name = 'AddCustomerRefundsTable1763900000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "customer_refund" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "document_number" VARCHAR(40) NOT NULL,
        "client_id" INTEGER NOT NULL,
        "warehouse_name" VARCHAR(120) NOT NULL DEFAULT 'Asosiy ombor',
        "payment_type" VARCHAR(20) NOT NULL,
        "refund_date" TIMESTAMPTZ NOT NULL,
        "due_date" DATE,
        "exchange_rate" NUMERIC(12,4),
        "customer_amount" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "cash_amount" NUMERIC(14,2) NOT NULL DEFAULT 0,
        "status" VARCHAR(20) NOT NULL DEFAULT 'confirmed',
        "notes" TEXT,
        "created_by_user" VARCHAR(120)
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_customer_refund_doc_no_active"
      ON "customer_refund" ("document_number")
      WHERE "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_customer_refund_client_status"
      ON "customer_refund" ("client_id", "status")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_customer_refund_active_created"
      ON "customer_refund" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_customer_refund_client_date"
      ON "customer_refund" ("client_id", "refund_date")
    `);

    await queryRunner.query(`
      DO $$
      DECLARE
        existing_values TEXT;
        rec RECORD;
      BEGIN
        FOR rec IN
          SELECT c.conname
          FROM pg_constraint c
          JOIN pg_class t ON t.oid = c.conrelid
          JOIN pg_namespace n ON n.oid = t.relnamespace
          WHERE c.contype = 'c'
            AND n.nspname = 'public'
            AND t.relname = 'financial_transaction'
            AND pg_get_constraintdef(c.oid) ILIKE '%reference_type%'
        LOOP
          EXECUTE format(
            'ALTER TABLE public.financial_transaction DROP CONSTRAINT %I',
            rec.conname
          );
        END LOOP;

        SELECT string_agg(quote_literal(v.value), ', ')
          INTO existing_values
        FROM (
          SELECT reference_type::text AS value
          FROM public.financial_transaction
          WHERE reference_type IS NOT NULL
          UNION SELECT 'purchase_receipt'
          UNION SELECT 'supplier_payment'
          UNION SELECT 'sale'
          UNION SELECT 'sale_return'
          UNION SELECT 'supplier_return'
          UNION SELECT 'supplier_discount'
          UNION SELECT 'customer_refund'
        ) v;

        EXECUTE format(
          'ALTER TABLE public.financial_transaction
           ADD CONSTRAINT "CHK_financial_transaction_reference_type"
           CHECK (
             reference_type IS NULL OR reference_type IN (%s)
           )',
          existing_values
        );
      END
      $$;
    `);
  }

  public async down(_queryRunner: QueryRunner): Promise<void> {
    // no-op
  }
}

