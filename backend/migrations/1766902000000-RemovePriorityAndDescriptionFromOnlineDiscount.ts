import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemovePriorityAndDescriptionFromOnlineDiscount1766902000000
  implements MigrationInterface
{
  name = 'RemovePriorityAndDescriptionFromOnlineDiscount1766902000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_discount_active_priority_created"
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_discount_active_created"
      ON "online_discount" ("isActive", "createdAt")
    `);
    await queryRunner.query(`
      ALTER TABLE "online_discount"
      DROP COLUMN IF EXISTS "priority"
    `);
    await queryRunner.query(`
      ALTER TABLE "online_discount"
      DROP COLUMN IF EXISTS "description"
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "online_discount"
      ADD COLUMN IF NOT EXISTS "description" text
    `);
    await queryRunner.query(`
      ALTER TABLE "online_discount"
      ADD COLUMN IF NOT EXISTS "priority" integer NOT NULL DEFAULT 0
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_online_discount_active_created"
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_online_discount_active_priority_created"
      ON "online_discount" ("isActive", "priority", "createdAt")
    `);
  }
}
