import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOriginTypeToBranchReplenishmentRequest1765345000000
  implements MigrationInterface
{
  name = 'AddOriginTypeToBranchReplenishmentRequest1765345000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request"
      ADD COLUMN IF NOT EXISTS "origin_type" character varying(30) NOT NULL DEFAULT 'branch_request'
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request"
      ADD COLUMN IF NOT EXISTS "requested_by_branch_user_id" character varying(255)
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request"
      ADD COLUMN IF NOT EXISTS "created_by_warehouse_user_id" character varying(255)
    `);

    await queryRunner.query(`
      UPDATE "branch_replenishment_request"
      SET "requested_by_branch_user_id" = "requested_by_user_id"
      WHERE "origin_type" = 'branch_request'
        AND "requested_by_branch_user_id" IS NULL
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request"
      DROP COLUMN IF EXISTS "created_by_warehouse_user_id"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request"
      DROP COLUMN IF EXISTS "requested_by_branch_user_id"
    `);

    await queryRunner.query(`
      ALTER TABLE "branch_replenishment_request"
      DROP COLUMN IF EXISTS "origin_type"
    `);
  }
}

