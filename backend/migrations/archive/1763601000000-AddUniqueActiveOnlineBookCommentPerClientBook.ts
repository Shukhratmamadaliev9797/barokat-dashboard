import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUniqueActiveOnlineBookCommentPerClientBook1763601000000
  implements MigrationInterface
{
  name = 'AddUniqueActiveOnlineBookCommentPerClientBook1763601000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      WITH ranked AS (
        SELECT
          id,
          ROW_NUMBER() OVER (
            PARTITION BY client_id, book_id
            ORDER BY "createdAt" DESC, id DESC
          ) AS rn
        FROM online_book_comment
        WHERE "isActive" = true
          AND client_id IS NOT NULL
      )
      UPDATE online_book_comment c
      SET
        "isActive" = false,
        "deletedAt" = NOW(),
        "deletedBy" = 'system-migration'
      FROM ranked r
      WHERE c.id = r.id
        AND r.rn > 1;
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_online_book_comment_client_book_active"
      ON "online_book_comment" ("client_id", "book_id")
      WHERE "isActive" = true AND "client_id" IS NOT NULL;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX IF EXISTS "ux_online_book_comment_client_book_active"`,
    );
  }
}
