import { MigrationInterface, QueryRunner } from 'typeorm';

export class DropBookVariantSkuColumn1765900000000
  implements MigrationInterface
{
  name = 'DropBookVariantSkuColumn1765900000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM pg_indexes
          WHERE schemaname = 'public'
            AND indexname = 'ux_book_variant_sku_active'
        ) THEN
          DROP INDEX public.ux_book_variant_sku_active;
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'book_variant'
            AND column_name = 'sku'
        ) THEN
          ALTER TABLE public.book_variant DROP COLUMN sku;
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'book_variant'
            AND column_name = 'sku'
        ) THEN
          ALTER TABLE public.book_variant ADD COLUMN sku character varying(100);
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      UPDATE public.book_variant
      SET sku = code::text
      WHERE sku IS NULL;
    `);

    await queryRunner.query(`
      ALTER TABLE public.book_variant
      ALTER COLUMN sku SET NOT NULL;
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS ux_book_variant_sku_active
      ON public.book_variant (sku)
      WHERE ("isActive" = true);
    `);
  }
}

