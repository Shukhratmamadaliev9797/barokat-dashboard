import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUserWorkScheduleColumns1765100000000 implements MigrationInterface {
  name = 'AddUserWorkScheduleColumns1765100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "user"
      ADD COLUMN IF NOT EXISTS "monthly_salary" numeric(14,2)
    `);
    await queryRunner.query(`
      ALTER TABLE "user"
      ADD COLUMN IF NOT EXISTS "arrival_time" character varying(5)
    `);
    await queryRunner.query(`
      ALTER TABLE "user"
      ADD COLUMN IF NOT EXISTS "departure_time" character varying(5)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "user"
      DROP COLUMN IF EXISTS "departure_time"
    `);
    await queryRunner.query(`
      ALTER TABLE "user"
      DROP COLUMN IF EXISTS "arrival_time"
    `);
    await queryRunner.query(`
      ALTER TABLE "user"
      DROP COLUMN IF EXISTS "monthly_salary"
    `);
  }
}
