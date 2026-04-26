module.exports = class AddClientSurnameAndAssignedUser1763710000000 {
  name = 'AddClientSurnameAndAssignedUser1763710000000';

  async up(queryRunner) {
    await queryRunner.query(`
      ALTER TABLE "client"
      ADD COLUMN IF NOT EXISTS "surname" character varying(255) NOT NULL DEFAULT ''
    `);
    await queryRunner.query(`
      ALTER TABLE "client"
      ADD COLUMN IF NOT EXISTS "assigned_user_id" integer
    `);

    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_client_name_active"
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_client_name_surname_active"
      ON "client" ("name", "surname")
      WHERE "isActive" = true
    `);
  }

  async down(queryRunner) {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_client_name_surname_active"
    `);
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_client_name_active"
      ON "client" ("name")
      WHERE "isActive" = true
    `);

    await queryRunner.query(`
      ALTER TABLE "client"
      DROP COLUMN IF EXISTS "assigned_user_id"
    `);
    await queryRunner.query(`
      ALTER TABLE "client"
      DROP COLUMN IF EXISTS "surname"
    `);
  }
};
