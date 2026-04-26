import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameBookVariantSkuToCode1765800000000
  implements MigrationInterface
{
  name = 'RenameBookVariantSkuToCode1765800000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'book_variant'
            AND column_name = 'sku'
        ) AND NOT EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'book_variant'
            AND column_name = 'code'
        ) THEN
          ALTER TABLE public.book_variant RENAME COLUMN sku TO code;
        END IF;
      END
      $$;
    `);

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
      CREATE UNIQUE INDEX IF NOT EXISTS ux_book_variant_code_active
      ON public.book_variant (code)
      WHERE ("isActive" = true);
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM pg_indexes
          WHERE schemaname = 'public'
            AND indexname = 'ux_book_variant_code_active'
        ) THEN
          DROP INDEX public.ux_book_variant_code_active;
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS ux_book_variant_sku_active
      ON public.book_variant (sku)
      WHERE ("isActive" = true);
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'book_variant'
            AND column_name = 'code'
        ) AND NOT EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_schema = 'public'
            AND table_name = 'book_variant'
            AND column_name = 'sku'
        ) THEN
          ALTER TABLE public.book_variant RENAME COLUMN code TO sku;
        END IF;
      END
      $$;
    `);
  }
}
