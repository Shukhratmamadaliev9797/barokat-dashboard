import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCustomerPaymentTable1765003000000 implements MigrationInterface {
  name = 'AddCustomerPaymentTable1765003000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS public.customer_payment (
        id integer NOT NULL,
        "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
        "createdBy" character varying(255),
        "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
        "updatedBy" character varying(255),
        "deletedAt" timestamp with time zone,
        "deletedBy" character varying(255),
        "isActive" boolean DEFAULT true NOT NULL,
        document_number character varying(40) NOT NULL,
        client_id integer NOT NULL,
        warehouse_name character varying(120) DEFAULT 'Asosiy ombor'::character varying NOT NULL,
        payment_type character varying(20) NOT NULL,
        payment_date timestamp with time zone NOT NULL,
        exchange_rate numeric(12,4),
        customer_amount numeric(14,2) DEFAULT 0 NOT NULL,
        cash_amount numeric(14,2) DEFAULT 0 NOT NULL,
        status character varying(20) DEFAULT 'confirmed'::character varying NOT NULL,
        notes text,
        created_by_user character varying(120)
      );
    `);

    await queryRunner.query(`
      CREATE SEQUENCE IF NOT EXISTS public.customer_payment_id_seq
        AS integer
        START WITH 1
        INCREMENT BY 1
        NO MINVALUE
        NO MAXVALUE
        CACHE 1;
    `);
    await queryRunner.query(`
      ALTER SEQUENCE public.customer_payment_id_seq OWNED BY public.customer_payment.id;
    `);
    await queryRunner.query(`
      ALTER TABLE ONLY public.customer_payment
        ALTER COLUMN id SET DEFAULT nextval('public.customer_payment_id_seq');
    `);

    await queryRunner.query(`
      ALTER TABLE ONLY public.customer_payment
        ADD CONSTRAINT customer_payment_pkey PRIMARY KEY (id);
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS ix_customer_payment_active_created
        ON public.customer_payment USING btree ("isActive", "createdAt");
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS ix_customer_payment_client_status
        ON public.customer_payment USING btree (client_id, status);
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS ix_customer_payment_client_date
        ON public.customer_payment USING btree (client_id, payment_date);
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS ux_customer_payment_doc_no_active
        ON public.customer_payment USING btree (document_number)
        WHERE ("isActive" = true);
    `);

    await queryRunner.query(`
      ALTER TABLE public.financial_transaction
        DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type";
    `);
    await queryRunner.query(`
      ALTER TABLE public.financial_transaction
        ADD CONSTRAINT "CHK_financial_transaction_reference_type"
        CHECK (
          (reference_type IS NULL)
          OR (
            (reference_type)::text = ANY (
              (ARRAY[
                'supplier_payment'::character varying,
                'purchase_receipt'::character varying,
                'sale'::character varying,
                'sale_return'::character varying,
                'supplier_return'::character varying,
                'supplier_discount'::character varying,
                'customer_refund'::character varying,
                'customer_payment'::character varying
              ])::text[]
            )
          )
        );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE public.financial_transaction
        DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type";
    `);
    await queryRunner.query(`
      ALTER TABLE public.financial_transaction
        ADD CONSTRAINT "CHK_financial_transaction_reference_type"
        CHECK (
          (reference_type IS NULL)
          OR (
            (reference_type)::text = ANY (
              (ARRAY[
                'supplier_payment'::character varying,
                'purchase_receipt'::character varying,
                'sale'::character varying,
                'sale_return'::character varying,
                'supplier_return'::character varying,
                'supplier_discount'::character varying,
                'customer_refund'::character varying
              ])::text[]
            )
          )
        );
    `);

    await queryRunner.query(`DROP INDEX IF EXISTS ux_customer_payment_doc_no_active;`);
    await queryRunner.query(`DROP INDEX IF EXISTS ix_customer_payment_client_date;`);
    await queryRunner.query(`DROP INDEX IF EXISTS ix_customer_payment_client_status;`);
    await queryRunner.query(`DROP INDEX IF EXISTS ix_customer_payment_active_created;`);
    await queryRunner.query(`
      ALTER TABLE ONLY public.customer_payment
        DROP CONSTRAINT IF EXISTS customer_payment_pkey;
    `);
    await queryRunner.query(`DROP TABLE IF EXISTS public.customer_payment;`);
    await queryRunner.query(`DROP SEQUENCE IF EXISTS public.customer_payment_id_seq;`);
  }
}
