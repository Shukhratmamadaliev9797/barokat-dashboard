import type { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchTables1762500000000 implements MigrationInterface {
  name = 'AddBranchTables1762500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "name" VARCHAR(255) NOT NULL,
        "code" VARCHAR(40) NOT NULL,
        "status" VARCHAR(20) NOT NULL DEFAULT 'active',
        "phone_number" VARCHAR(50),
        "email" VARCHAR(255),
        "manager_name" VARCHAR(255),
        "address_line_1" VARCHAR(255) NOT NULL,
        "address_line_2" VARCHAR(255),
        "city" VARCHAR(100),
        "region" VARCHAR(100),
        "postal_code" VARCHAR(30),
        "country_code" VARCHAR(2) NOT NULL DEFAULT 'UZ',
        "timezone" VARCHAR(64),
        "notes" TEXT
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_name_active"
      ON "branch" ("name")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_code_active"
      ON "branch" ("code")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_active_created"
      ON "branch" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_inventory" (
        "id" SERIAL PRIMARY KEY,
        "createdAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "createdBy" VARCHAR(255),
        "updatedAt" TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        "updatedBy" VARCHAR(255),
        "deletedAt" TIMESTAMPTZ,
        "deletedBy" VARCHAR(255),
        "isActive" BOOLEAN NOT NULL DEFAULT true,
        "branch_id" INTEGER NOT NULL,
        "book_variant_id" INTEGER NOT NULL,
        "on_hand_quantity" INTEGER NOT NULL DEFAULT 0,
        "reserved_quantity" INTEGER NOT NULL DEFAULT 0,
        "average_cost" NUMERIC(12,2) NOT NULL DEFAULT '0',
        "last_movement_at" TIMESTAMPTZ
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_inventory_branch_variant_active"
      ON "branch_inventory" ("branch_id", "book_variant_id")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_branch"
      ON "branch_inventory" ("branch_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_variant"
      ON "branch_inventory" ("book_variant_id")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_inventory_active_created"
      ON "branch_inventory" ("isActive", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_inventory_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_inventory_variant"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_inventory_branch"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_branch_inventory_branch_variant_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch_inventory"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "ix_branch_active_created"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_branch_code_active"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "ux_branch_name_active"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "branch"`);
  }
}
