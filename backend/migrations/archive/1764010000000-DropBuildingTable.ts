import { MigrationInterface, QueryRunner } from 'typeorm';

export class DropBuildingTable1764010000000 implements MigrationInterface {
  name = 'DropBuildingTable1764010000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "building"`);
    await queryRunner.query(`DROP SEQUENCE IF EXISTS "building_id_seq"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "building" (
        "id" SERIAL NOT NULL,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "createdBy" character varying,
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedBy" character varying,
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        "deletedBy" character varying,
        "isActive" boolean NOT NULL DEFAULT true,
        "address" text NOT NULL,
        "residentsCount" integer NOT NULL DEFAULT 0,
        "areaTotal" numeric(12,2) NOT NULL DEFAULT 0,
        "floorCount" integer NOT NULL DEFAULT 1,
        "latitude" numeric(10,6) NOT NULL,
        "longitude" numeric(10,6) NOT NULL,
        CONSTRAINT "PK_building_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_building_active_created"
      ON "building" ("isActive", "createdAt")
    `);
  }
}
