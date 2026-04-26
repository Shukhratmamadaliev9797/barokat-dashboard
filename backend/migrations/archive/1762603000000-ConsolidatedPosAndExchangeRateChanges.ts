import type { MigrationInterface, QueryRunner } from 'typeorm';

export class ConsolidatedPosAndExchangeRateChanges1762603000000 implements MigrationInterface {
  name = 'ConsolidatedPosAndExchangeRateChanges1762603000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "exchange_rate" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "base_currency" VARCHAR(3) NOT NULL,
        "quote_currency" VARCHAR(3) NOT NULL,
        "rate" NUMERIC(12,4) NOT NULL,
        "effective_at" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "source" VARCHAR(60),
        "note" TEXT
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_exchange_rate_pair_effective"
      ON "exchange_rate" ("base_currency", "quote_currency", "effective_at")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_exchange_rate_active_effective"
      ON "exchange_rate" ("isActive", "effective_at")
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_exchange_rate_active_pair"
      ON "exchange_rate" ("base_currency", "quote_currency")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      ALTER TABLE purchase_receipt
      ADD COLUMN IF NOT EXISTS supplier_payment_amount NUMERIC(14,2)
    `);
    await queryRunner.query(`
      ALTER TABLE purchase_receipt
      ADD COLUMN IF NOT EXISTS supplier_payment_method VARCHAR(20)
    `);

    await queryRunner.query(`
      UPDATE purchase_receipt
      SET supplier_payment_amount = CAST(regexp_replace(notes, '\\s+', '', 'g') AS NUMERIC(14,2)),
          notes = NULL
      WHERE supplier_payment_amount IS NULL
        AND notes IS NOT NULL
        AND regexp_replace(notes, '\\s+', '', 'g') ~ '^[0-9]+(\\.[0-9]{1,2})?$'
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
          UNION
          SELECT 'purchase_receipt'
          UNION
          SELECT 'supplier_payment'
          UNION
          SELECT 'sale'
          UNION
          SELECT 'sale_return'
          UNION
          SELECT 'kirim_document'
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

    await queryRunner.query(`
      UPDATE financial_transaction
      SET reference_type = 'purchase_receipt'
      WHERE reference_type = 'kirim_document'
    `);

    await queryRunner.query(`
      INSERT INTO financial_transaction
        (financial_account_id, type, direction, amount, currency, exchange_rate, amount_in_uzs,
         payment_method, reference_id, reference_type, transaction_date, notes,
         "isActive", "createdAt", "updatedAt", "createdBy")
      SELECT
        s.financial_account_id,
        'SUPPLIER_PAYMENT',
        'CREDIT',
        pr.supplier_payment_amount::numeric(14,2),
        CASE WHEN pr.purchase_currency = 'USD' THEN 'USD' ELSE 'UZS' END,
        CASE
          WHEN pr.purchase_currency = 'USD'
            THEN COALESCE(NULLIF(pr.exchange_rate::text, '')::numeric, 1)
          ELSE 1
        END,
        (
          pr.supplier_payment_amount::numeric(14,2) *
          CASE
            WHEN pr.purchase_currency = 'USD'
              THEN COALESCE(NULLIF(pr.exchange_rate::text, '')::numeric, 1)
            ELSE 1
          END
        )::numeric(16,2),
        COALESCE(pr.supplier_payment_method, 'TRANSFER'),
        pr.id,
        'purchase_receipt',
        pr.received_at,
        CONCAT('Backfill: supplier payment from purchase receipt #', pr.document_number),
        true,
        NOW(),
        NOW(),
        'migration'
      FROM purchase_receipt pr
      INNER JOIN supplier s
        ON s.id = pr.supplier_id
       AND s."isActive" = true
      WHERE pr."isActive" = true
        AND pr.status = 'confirmed'
        AND pr.supplier_payment_amount IS NOT NULL
        AND pr.supplier_payment_amount::numeric > 0
        AND s.financial_account_id IS NOT NULL
        AND NOT EXISTS (
          SELECT 1
          FROM financial_transaction ft
          WHERE ft."isActive" = true
            AND ft.reference_id = pr.id
            AND ft.reference_type IN ('purchase_receipt', 'kirim_document')
            AND ft.direction = 'CREDIT'
            AND ft.type = 'SUPPLIER_PAYMENT'
        )
    `);

    await queryRunner.query(`
      ALTER TABLE sale_document
      ADD COLUMN IF NOT EXISTS seller_id integer,
      ADD COLUMN IF NOT EXISTS receipt_mode varchar(20),
      ADD COLUMN IF NOT EXISTS payment_channel varchar(20),
      ADD COLUMN IF NOT EXISTS wallet_currency varchar(4),
      ADD COLUMN IF NOT EXISTS archived_at timestamptz,
      ADD COLUMN IF NOT EXISTS archived_by varchar(255),
      ADD COLUMN IF NOT EXISTS archive_note text
    `);

    await queryRunner.query(`
      ALTER TABLE sale_document_line
      ADD COLUMN IF NOT EXISTS reserved_quantity integer NOT NULL DEFAULT 0
    `);
  }

  public async down(_queryRunner: QueryRunner): Promise<void> {
    // Intentionally no-op for forward-safe consolidated rollout.
  }
}
