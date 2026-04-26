import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCodeColumnToAllTables1765001000000
  implements MigrationInterface
{
  name = 'AddCodeColumnToAllTables1765001000000';

  private quoteIdent(identifier: string): string {
    return `"${identifier.replace(/"/g, '""')}"`;
  }

  public async up(queryRunner: QueryRunner): Promise<void> {
    const rows = (await queryRunner.query(`
      SELECT t.table_name
      FROM information_schema.tables t
      WHERE t.table_schema = 'public'
        AND t.table_type = 'BASE TABLE'
        AND t.table_name NOT IN ('migrations', 'typeorm_metadata')
        AND EXISTS (
          SELECT 1
          FROM information_schema.columns c
          WHERE c.table_schema = 'public'
            AND c.table_name = t.table_name
            AND c.column_name = 'id'
        )
        AND NOT EXISTS (
          SELECT 1
          FROM information_schema.columns c
          WHERE c.table_schema = 'public'
            AND c.table_name = t.table_name
            AND c.column_name = 'code'
        )
      ORDER BY t.table_name
    `)) as Array<{ table_name: string }>;

    for (const { table_name } of rows) {
      const table = this.quoteIdent(table_name);
      const seqName = `${table_name}_code_seq`;
      const seq = this.quoteIdent(seqName);

      await queryRunner.query(
        `ALTER TABLE "public".${table} ADD COLUMN IF NOT EXISTS "code" bigint`,
      );
      await queryRunner.query(
        `CREATE SEQUENCE IF NOT EXISTS "public".${seq} START WITH 1 INCREMENT BY 1`,
      );
      await queryRunner.query(
        `ALTER SEQUENCE "public".${seq} OWNED BY "public".${table}."code"`,
      );
      await queryRunner.query(
        `ALTER TABLE "public".${table} ALTER COLUMN "code" SET DEFAULT nextval('"public".${seqName}')`,
      );

      // Existing rows get stable order number based on current primary key order.
      await queryRunner.query(
        `UPDATE "public".${table} SET "code" = "id"::bigint WHERE "code" IS NULL`,
      );

      const maxRow = (await queryRunner.query(
        `SELECT COALESCE(MAX("code"), 0)::bigint AS max_code, COUNT(*)::bigint AS row_count FROM "public".${table}`,
      )) as Array<{ max_code: string; row_count: string }>;

      const maxCode = Number(maxRow[0]?.max_code ?? 0);
      const rowCount = Number(maxRow[0]?.row_count ?? 0);
      const seed = Math.max(maxCode, 1);
      const isCalled = rowCount > 0;

      await queryRunner.query(
        `SELECT setval('"public".${seqName}', ${seed}, ${isCalled ? 'true' : 'false'})`,
      );

      await queryRunner.query(
        `ALTER TABLE "public".${table} ALTER COLUMN "code" SET NOT NULL`,
      );
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const rows = (await queryRunner.query(`
      SELECT t.table_name
      FROM information_schema.tables t
      WHERE t.table_schema = 'public'
        AND t.table_type = 'BASE TABLE'
        AND t.table_name NOT IN ('migrations', 'typeorm_metadata')
        AND EXISTS (
          SELECT 1
          FROM information_schema.columns c
          WHERE c.table_schema = 'public'
            AND c.table_name = t.table_name
            AND c.column_name = 'code'
        )
      ORDER BY t.table_name
    `)) as Array<{ table_name: string }>;

    for (const { table_name } of rows) {
      const table = this.quoteIdent(table_name);
      const seqName = `${table_name}_code_seq`;
      const seq = this.quoteIdent(seqName);

      await queryRunner.query(
        `ALTER TABLE "public".${table} ALTER COLUMN "code" DROP DEFAULT`,
      );
      await queryRunner.query(
        `ALTER TABLE "public".${table} DROP COLUMN IF EXISTS "code"`,
      );
      await queryRunner.query(`DROP SEQUENCE IF EXISTS "public".${seq}`);
    }
  }
}
