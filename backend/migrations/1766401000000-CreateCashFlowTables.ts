import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateCashFlowTables1766401000000 implements MigrationInterface {
  name = 'CreateCashFlowTables1766401000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "cash_flow_document" (
        "id" SERIAL NOT NULL,
        "document_number" character varying(50) NOT NULL,
        "document_date" TIMESTAMPTZ NOT NULL,
        "status" character varying(20) NOT NULL DEFAULT 'confirmed',
        "financial_account_id" integer NOT NULL,
        "branch_id" integer,
        "total_in_uzs" numeric(16,2) NOT NULL DEFAULT '0',
        "total_out_uzs" numeric(16,2) NOT NULL DEFAULT '0',
        "notes" text,
        "confirmed_by" character varying(255),
        "cancelled_by" character varying(255),
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "createdBy" character varying,
        "updatedBy" character varying,
        "deletedBy" character varying,
        CONSTRAINT "PK_cash_flow_document_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_cash_flow_document_number" UNIQUE ("document_number")
      )
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "cash_flow_line" (
        "id" SERIAL NOT NULL,
        "cash_flow_document_id" integer NOT NULL,
        "action" character varying(200) NOT NULL,
        "payment_method" character varying(20) NOT NULL,
        "flow_type" character varying(10) NOT NULL,
        "amount" numeric(14,2) NOT NULL,
        "currency" character varying(4) NOT NULL,
        "exchange_rate" numeric(12,4) NOT NULL DEFAULT '1',
        "amount_in_uzs" numeric(16,2) NOT NULL,
        "note" text,
        "financial_transaction_id" integer,
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP,
        "createdBy" character varying,
        "updatedBy" character varying,
        "deletedBy" character varying,
        CONSTRAINT "PK_cash_flow_line_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_cash_flow_line_document" FOREIGN KEY ("cash_flow_document_id")
          REFERENCES "cash_flow_document"("id") ON DELETE CASCADE ON UPDATE NO ACTION
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_cash_flow_document_status_date"
      ON "cash_flow_document" ("status", "document_date")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_cash_flow_document_branch_date"
      ON "cash_flow_document" ("branch_id", "document_date")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_cash_flow_line_document"
      ON "cash_flow_line" ("cash_flow_document_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_cash_flow_line_financial_tx"
      ON "cash_flow_line" ("financial_transaction_id")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_cash_flow_line_financial_tx"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_cash_flow_line_document"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_cash_flow_document_branch_date"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_cash_flow_document_status_date"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "cash_flow_line"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "cash_flow_document"`);
  }
}
