import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserEmploymentStatus1766100000000 implements MigrationInterface {
  name = 'AddUserEmploymentStatus1766100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "user"
      ADD COLUMN IF NOT EXISTS employment_status varchar(20)
    `);

    await queryRunner.query(`
      UPDATE "user"
      SET employment_status = 'active'
      WHERE employment_status IS NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "user"
      ALTER COLUMN employment_status SET DEFAULT 'active'
    `);

    await queryRunner.query(`
      ALTER TABLE "user"
      ALTER COLUMN employment_status SET NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE "user"
      DROP CONSTRAINT IF EXISTS "CHK_user_employment_status"
    `);

    await queryRunner.query(`
      ALTER TABLE "user"
      ADD CONSTRAINT "CHK_user_employment_status"
      CHECK (employment_status IN ('active', 'terminated'))
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_user_username_active"
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX "ux_user_username_active"
      ON "user" ("username")
      WHERE "isActive" = true AND employment_status = 'active'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_user_username_active"
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX "ux_user_username_active"
      ON "user" ("username")
      WHERE "isActive" = true
    `);

    await queryRunner.query(`
      ALTER TABLE "user"
      DROP CONSTRAINT IF EXISTS "CHK_user_employment_status"
    `);

    await queryRunner.query(`
      ALTER TABLE "user"
      DROP COLUMN IF EXISTS employment_status
    `);
  }
}
