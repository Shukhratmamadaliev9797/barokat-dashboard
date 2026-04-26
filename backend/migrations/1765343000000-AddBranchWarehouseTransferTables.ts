import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBranchWarehouseTransferTables1765343000000
  implements MigrationInterface
{
  name = 'AddBranchWarehouseTransferTables1765343000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_warehouse_transfer" (
        "id" SERIAL NOT NULL,
        "transfer_number" character varying(50) NOT NULL,
        "branch_id" integer NOT NULL,
        "source_warehouse_id" integer NOT NULL,
        "status" character varying(20) NOT NULL DEFAULT 'transferred',
        "created_by_user_id" character varying(255) NOT NULL,
        "created_at_workflow" TIMESTAMP WITH TIME ZONE NOT NULL,
        "notes" text,
        "isActive" boolean NOT NULL DEFAULT true,
        "createdBy" character varying(255),
        "updatedBy" character varying(255),
        "deletedBy" character varying(255),
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_branch_warehouse_transfer_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_branch_warehouse_transfer_number_active"
      ON "branch_warehouse_transfer" ("transfer_number")
      WHERE "deletedAt" IS NULL AND "isActive" = true
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_warehouse_transfer_branch_status"
      ON "branch_warehouse_transfer" ("branch_id", "status")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_warehouse_transfer_active_created"
      ON "branch_warehouse_transfer" ("isActive", "createdAt")
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "branch_warehouse_transfer_line" (
        "id" SERIAL NOT NULL,
        "transfer_id" integer NOT NULL,
        "book_variant_id" integer NOT NULL,
        "quantity" integer NOT NULL,
        "incoming_unit_price" numeric(12,2),
        "branch_sale_price" numeric(12,2),
        "branch_retail_price" numeric(12,2),
        "line_total_incoming" numeric(14,2),
        "isActive" boolean NOT NULL DEFAULT true,
        "createdBy" character varying(255),
        "updatedBy" character varying(255),
        "deletedBy" character varying(255),
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_branch_warehouse_transfer_line_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_warehouse_transfer_line_transfer"
      ON "branch_warehouse_transfer_line" ("transfer_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_warehouse_transfer_line_variant"
      ON "branch_warehouse_transfer_line" ("book_variant_id")
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_branch_warehouse_transfer_line_active_created"
      ON "branch_warehouse_transfer_line" ("isActive", "createdAt")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_warehouse_transfer_line_active_created"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_warehouse_transfer_line_variant"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_warehouse_transfer_line_transfer"
    `);
    await queryRunner.query(`
      DROP TABLE IF EXISTS "branch_warehouse_transfer_line"
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_warehouse_transfer_active_created"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_branch_warehouse_transfer_branch_status"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_branch_warehouse_transfer_number_active"
    `);
    await queryRunner.query(`
      DROP TABLE IF EXISTS "branch_warehouse_transfer"
    `);
  }
}
