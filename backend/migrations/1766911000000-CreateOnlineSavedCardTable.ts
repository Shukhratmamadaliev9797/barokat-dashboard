import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOnlineSavedCardTable1766911000000
  implements MigrationInterface
{
  name = 'CreateOnlineSavedCardTable1766911000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_saved_card" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "client_id" integer NOT NULL,
        "card_number" character varying(32) NOT NULL,
        "cardholder_name" character varying(120) NOT NULL,
        "expiry" character varying(10) NOT NULL,
        "last4" character varying(4) NOT NULL,
        "is_default" boolean NOT NULL DEFAULT false,
        CONSTRAINT "PK_online_saved_card_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_online_saved_card_client_number_active"
      ON "online_saved_card" ("client_id", "card_number")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_saved_card_client_default_updated"
      ON "online_saved_card" ("client_id", "is_default", "updatedAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_saved_card_client_default_updated"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_online_saved_card_client_number_active"
    `);

    await queryRunner.query(`
      DROP TABLE IF EXISTS "online_saved_card"
    `);
  }
}
