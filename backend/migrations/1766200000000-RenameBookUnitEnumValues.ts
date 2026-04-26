import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameBookUnitEnumValues1766200000000 implements MigrationInterface {
  name = 'RenameBookUnitEnumValues1766200000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM pg_type t
          JOIN pg_enum e ON e.enumtypid = t.oid
          WHERE t.typname = 'book_unit_enum'
            AND e.enumlabel = 'shtuk'
        ) THEN
          ALTER TYPE public.book_unit_enum RENAME VALUE 'shtuk' TO 'dona';
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM pg_type t
          JOIN pg_enum e ON e.enumtypid = t.oid
          WHERE t.typname = 'book_unit_enum'
            AND e.enumlabel = 'upakovka'
        ) THEN
          ALTER TYPE public.book_unit_enum RENAME VALUE 'upakovka' TO 'qadoq';
        END IF;
      END
      $$;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM pg_type t
          JOIN pg_enum e ON e.enumtypid = t.oid
          WHERE t.typname = 'book_unit_enum'
            AND e.enumlabel = 'qadoq'
        ) THEN
          ALTER TYPE public.book_unit_enum RENAME VALUE 'qadoq' TO 'upakovka';
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM pg_type t
          JOIN pg_enum e ON e.enumtypid = t.oid
          WHERE t.typname = 'book_unit_enum'
            AND e.enumlabel = 'dona'
        ) THEN
          ALTER TYPE public.book_unit_enum RENAME VALUE 'dona' TO 'shtuk';
        END IF;
      END
      $$;
    `);
  }
}
