import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUsdRateSnapshotToCashFlowDocument1766402000000
  implements MigrationInterface
{
  name = 'AddUsdRateSnapshotToCashFlowDocument1766402000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "cash_flow_document"
      ADD COLUMN IF NOT EXISTS "usd_rate_snapshot" NUMERIC(12,4)
    `);

    await queryRunner.query(`
      UPDATE "cash_flow_document" d
      SET "usd_rate_snapshot" = src.usd_rate
      FROM (
        SELECT
          l.cash_flow_document_id AS doc_id,
          MAX(l.exchange_rate)::numeric(12,4) AS usd_rate
        FROM "cash_flow_line" l
        WHERE l.currency = 'USD'
          AND l."isActive" = true
        GROUP BY l.cash_flow_document_id
      ) src
      WHERE d.id = src.doc_id
        AND d."usd_rate_snapshot" IS NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "cash_flow_document"
      DROP COLUMN IF EXISTS "usd_rate_snapshot"
    `);
  }
}
