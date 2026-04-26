import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBookVariantForeignKeys1765340000000
  implements MigrationInterface
{
  name = 'AddBookVariantForeignKeys1765340000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      DECLARE
        target_table text;
        target_constraint text;
      BEGIN
        FOREACH target_table IN ARRAY ARRAY[
          'branch_inventory',
          'branch_replenishment_request_line',
          'inventory_document_line',
          'inventory_movement',
          'online_book_comment',
          'online_order_line',
          'purchase_receipt_line',
          'sale_document_line',
          'sale_return_line',
          'stock_lot',
          'stock_movement',
          'supplier_discount_line',
          'supplier_return_line',
          'branch_sale_document_line',
          'branch_sale_return_line',
          'branch_stock_movement',
          'transfer_profit_snapshot'
        ]
        LOOP
          IF NOT EXISTS (
            SELECT 1
            FROM information_schema.columns
            WHERE table_schema = 'public'
              AND table_name = target_table
              AND column_name = 'book_variant_id'
          ) THEN
            CONTINUE;
          END IF;

          IF EXISTS (
            SELECT 1
            FROM pg_constraint c
            JOIN pg_class t ON t.oid = c.conrelid
            JOIN pg_namespace n ON n.oid = t.relnamespace
            JOIN unnest(c.conkey) AS key(attnum) ON TRUE
            JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = key.attnum
            WHERE c.contype = 'f'
              AND n.nspname = 'public'
              AND t.relname = target_table
              AND a.attname = 'book_variant_id'
              AND c.confrelid = 'public.book_variant'::regclass
          ) THEN
            CONTINUE;
          END IF;

          target_constraint := format('fk_%s_book_variant_id', target_table);

          EXECUTE format(
            'ALTER TABLE public.%I ADD CONSTRAINT %I FOREIGN KEY (book_variant_id) REFERENCES public.book_variant(id) ON DELETE RESTRICT NOT VALID',
            target_table,
            target_constraint
          );
        END LOOP;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      DECLARE
        target_table text;
        target_constraint text;
      BEGIN
        FOREACH target_table IN ARRAY ARRAY[
          'branch_inventory',
          'branch_replenishment_request_line',
          'inventory_document_line',
          'inventory_movement',
          'online_book_comment',
          'online_order_line',
          'purchase_receipt_line',
          'sale_document_line',
          'sale_return_line',
          'stock_lot',
          'stock_movement',
          'supplier_discount_line',
          'supplier_return_line',
          'branch_sale_document_line',
          'branch_sale_return_line',
          'branch_stock_movement',
          'transfer_profit_snapshot'
        ]
        LOOP
          IF NOT EXISTS (
            SELECT 1
            FROM information_schema.tables
            WHERE table_schema = 'public'
              AND table_name = target_table
          ) THEN
            CONTINUE;
          END IF;

          target_constraint := format('fk_%s_book_variant_id', target_table);

          EXECUTE format(
            'ALTER TABLE public.%I DROP CONSTRAINT IF EXISTS %I',
            target_table,
            target_constraint
          );
        END LOOP;
      END
      $$;
    `);
  }
}
