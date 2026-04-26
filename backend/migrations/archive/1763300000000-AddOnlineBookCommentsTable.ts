import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOnlineBookCommentsTable1763300000000
  implements MigrationInterface
{
  name = 'AddOnlineBookCommentsTable1763300000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "online_book_comment" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "client_id" integer,
        "book_id" integer NOT NULL,
        "book_variant_id" integer,
        "rating" smallint,
        "comment" text NOT NULL,
        "status" character varying(20) NOT NULL DEFAULT 'pending',
        "moderated_by_user_id" character varying(255),
        "moderated_at" TIMESTAMPTZ,
        "rejection_reason" text,
        CONSTRAINT "PK_online_book_comment_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_online_book_comment_status" CHECK (
          "status" IN ('pending', 'approved', 'rejected')
        )
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_book_comment_book_status_created"
      ON "online_book_comment" ("book_id", "status", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_book_comment_variant_status_created"
      ON "online_book_comment" ("book_variant_id", "status", "createdAt")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_book_comment_client_created"
      ON "online_book_comment" ("client_id", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_online_book_comment_client_created"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_online_book_comment_variant_status_created"`,
    );
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ix_online_book_comment_book_status_created"`,
    );
    await queryRunner.query(`DROP TABLE IF EXISTS "online_book_comment"`);
  }
}
