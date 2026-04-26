import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveReceivedAndConfirmedAtFromPurchaseReceipt1765350000000
  implements MigrationInterface
{
  name = 'RemoveReceivedAndConfirmedAtFromPurchaseReceipt1765350000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "public"."ix_purchase_receipt_received"`,
    );
    await queryRunner.query(
      `ALTER TABLE "purchase_receipt" DROP COLUMN IF EXISTS "received_at"`,
    );
    await queryRunner.query(
      `ALTER TABLE "purchase_receipt" DROP COLUMN IF EXISTS "confirmed_at"`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "purchase_receipt" ADD COLUMN IF NOT EXISTS "received_at" TIMESTAMPTZ`,
    );
    await queryRunner.query(
      `UPDATE "purchase_receipt" SET "received_at" = COALESCE("createdAt", NOW()) WHERE "received_at" IS NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "purchase_receipt" ALTER COLUMN "received_at" SET NOT NULL`,
    );
    await queryRunner.query(
      `ALTER TABLE "purchase_receipt" ADD COLUMN IF NOT EXISTS "confirmed_at" TIMESTAMPTZ`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "ix_purchase_receipt_received" ON "purchase_receipt" ("received_at")`,
    );
  }
}

