import { MigrationInterface, QueryRunner } from 'typeorm';

export class RenameBusinessCodeAndUseCodeSequence1765002000000
  implements MigrationInterface
{
  name = 'RenameBusinessCodeAndUseCodeSequence1765002000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // branch: business code -> branch_document
    await queryRunner.query(`DROP INDEX IF EXISTS "public"."ux_branch_code_active"`);
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'branch' AND column_name = 'code'
        )
        AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'branch' AND column_name = 'branch_document'
        ) THEN
          ALTER TABLE "public"."branch" RENAME COLUMN "code" TO "branch_document";
        END IF;
      END
      $$;
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_document_active"
      ON "public"."branch" ("branch_document")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    // language: business code -> language_document
    await queryRunner.query(`DROP INDEX IF EXISTS "public"."ux_language_code_active"`);
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'language' AND column_name = 'code'
        )
        AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'language' AND column_name = 'language_document'
        ) THEN
          ALTER TABLE "public"."language" RENAME COLUMN "code" TO "language_document";
        END IF;
      END
      $$;
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_language_document_active"
      ON "public"."language" ("language_document")
      WHERE "isActive" = true
    `);

    // branch.code becomes sequence-based row order number
    await queryRunner.query(
      `ALTER TABLE "public"."branch" ADD COLUMN IF NOT EXISTS "code" bigint`,
    );
    await queryRunner.query(
      `CREATE SEQUENCE IF NOT EXISTS "public"."branch_code_seq" START WITH 1 INCREMENT BY 1`,
    );
    await queryRunner.query(
      `ALTER SEQUENCE "public"."branch_code_seq" OWNED BY "public"."branch"."code"`,
    );
    await queryRunner.query(
      `ALTER TABLE "public"."branch" ALTER COLUMN "code" SET DEFAULT nextval('"public".branch_code_seq')`,
    );
    await queryRunner.query(
      `UPDATE "public"."branch" SET "code" = "id"::bigint WHERE "code" IS NULL`,
    );
    await queryRunner.query(`
      SELECT setval(
        '"public".branch_code_seq',
        GREATEST(COALESCE((SELECT MAX("code") FROM "public"."branch"), 0), 1),
        (SELECT COUNT(*) > 0 FROM "public"."branch")
      )
    `);
    await queryRunner.query(
      `ALTER TABLE "public"."branch" ALTER COLUMN "code" SET NOT NULL`,
    );

    // language.code becomes sequence-based row order number
    await queryRunner.query(
      `ALTER TABLE "public"."language" ADD COLUMN IF NOT EXISTS "code" bigint`,
    );
    await queryRunner.query(
      `CREATE SEQUENCE IF NOT EXISTS "public"."language_code_seq" START WITH 1 INCREMENT BY 1`,
    );
    await queryRunner.query(
      `ALTER SEQUENCE "public"."language_code_seq" OWNED BY "public"."language"."code"`,
    );
    await queryRunner.query(
      `ALTER TABLE "public"."language" ALTER COLUMN "code" SET DEFAULT nextval('"public".language_code_seq')`,
    );
    await queryRunner.query(
      `UPDATE "public"."language" SET "code" = "id"::bigint WHERE "code" IS NULL`,
    );
    await queryRunner.query(`
      SELECT setval(
        '"public".language_code_seq',
        GREATEST(COALESCE((SELECT MAX("code") FROM "public"."language"), 0), 1),
        (SELECT COUNT(*) > 0 FROM "public"."language")
      )
    `);
    await queryRunner.query(
      `ALTER TABLE "public"."language" ALTER COLUMN "code" SET NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "public"."ux_branch_document_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "public"."ux_language_document_active"`);

    await queryRunner.query(`ALTER TABLE "public"."branch" ALTER COLUMN "code" DROP DEFAULT`);
    await queryRunner.query(`ALTER TABLE "public"."branch" DROP COLUMN IF EXISTS "code"`);
    await queryRunner.query(`DROP SEQUENCE IF EXISTS "public"."branch_code_seq"`);

    await queryRunner.query(`ALTER TABLE "public"."language" ALTER COLUMN "code" DROP DEFAULT`);
    await queryRunner.query(`ALTER TABLE "public"."language" DROP COLUMN IF EXISTS "code"`);
    await queryRunner.query(`DROP SEQUENCE IF EXISTS "public"."language_code_seq"`);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'branch' AND column_name = 'branch_document'
        )
        AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'branch' AND column_name = 'code'
        ) THEN
          ALTER TABLE "public"."branch" RENAME COLUMN "branch_document" TO "code";
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'language' AND column_name = 'language_document'
        )
        AND NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_schema = 'public' AND table_name = 'language' AND column_name = 'code'
        ) THEN
          ALTER TABLE "public"."language" RENAME COLUMN "language_document" TO "code";
        END IF;
      END
      $$;
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_code_active"
      ON "public"."branch" ("code")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_language_code_active"
      ON "public"."language" ("code")
      WHERE "isActive" = true
    `);
  }
}
