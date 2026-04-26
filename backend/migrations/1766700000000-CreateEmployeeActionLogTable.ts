import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEmployeeActionLogTable1766700000000
  implements MigrationInterface
{
  name = 'CreateEmployeeActionLogTable1766700000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "employee_action_log" (
        "id" SERIAL NOT NULL,
        "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "actor_user_id" integer,
        "actor_username" character varying(160),
        "service" character varying(80) NOT NULL,
        "module" character varying(80) NOT NULL,
        "action" character varying(30) NOT NULL,
        "entity_type" character varying(80) NOT NULL,
        "entity_id" character varying(120) NOT NULL,
        "request_id" character varying(120),
        "method" character varying(10),
        "path" character varying(255),
        "ip" character varying(64),
        "user_agent" text,
        "success" boolean NOT NULL DEFAULT true,
        "status_code" integer,
        "before_data" jsonb,
        "after_data" jsonb,
        "diff" jsonb,
        "meta" jsonb,
        CONSTRAINT "PK_employee_action_log_id" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_employee_action_log_actor_created"
      ON "employee_action_log" ("actor_user_id", "created_at" DESC)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_employee_action_log_entity_created"
      ON "employee_action_log" ("entity_type", "entity_id", "created_at" DESC)
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "ix_employee_action_log_module_created"
      ON "employee_action_log" ("module", "created_at" DESC)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_employee_action_log_module_created"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_employee_action_log_entity_created"
    `);
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ix_employee_action_log_actor_created"
    `);
    await queryRunner.query(`
      DROP TABLE IF EXISTS "employee_action_log"
    `);
  }
}

