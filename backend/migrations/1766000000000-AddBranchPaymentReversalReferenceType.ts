import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchPaymentReversalReferenceType1766000000000
  implements MigrationInterface
{
  name = 'AddBranchPaymentReversalReferenceType1766000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type"
    `);

    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      ADD CONSTRAINT "CHK_financial_transaction_reference_type"
      CHECK (
        (reference_type IS NULL)
        OR (
          (reference_type)::text = ANY (
            (
              ARRAY[
                'supplier_payment'::character varying,
                'purchase_receipt'::character varying,
                'sale'::character varying,
                'sale_return'::character varying,
                'supplier_return'::character varying,
                'supplier_discount'::character varying,
                'customer_refund'::character varying,
                'customer_payment'::character varying,
                'branch_payment'::character varying,
                'branch_payment_reversal'::character varying,
                'branch_replenishment'::character varying,
                'employee_advance'::character varying,
                'employee_salary_payment'::character varying
              ]
            )::text[]
          )
        )
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      DROP CONSTRAINT IF EXISTS "CHK_financial_transaction_reference_type"
    `);

    await queryRunner.query(`
      ALTER TABLE "financial_transaction"
      ADD CONSTRAINT "CHK_financial_transaction_reference_type"
      CHECK (
        (reference_type IS NULL)
        OR (
          (reference_type)::text = ANY (
            (
              ARRAY[
                'supplier_payment'::character varying,
                'purchase_receipt'::character varying,
                'sale'::character varying,
                'sale_return'::character varying,
                'supplier_return'::character varying,
                'supplier_discount'::character varying,
                'customer_refund'::character varying,
                'customer_payment'::character varying,
                'branch_payment'::character varying,
                'branch_replenishment'::character varying,
                'employee_advance'::character varying,
                'employee_salary_payment'::character varying
              ]
            )::text[]
          )
        )
      )
    `);
  }
}
