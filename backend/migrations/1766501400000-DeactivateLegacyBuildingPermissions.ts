import { MigrationInterface, QueryRunner } from 'typeorm';

export class DeactivateLegacyBuildingPermissions1766501400000
  implements MigrationInterface
{
  name = 'DeactivateLegacyBuildingPermissions1766501400000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE permission
      SET
        "isActive" = false,
        "deletedAt" = COALESCE("deletedAt", NOW()),
        "deletedBy" = COALESCE("deletedBy", 'system:permissions-cleanup')
      WHERE path LIKE '/buildings%';
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE permission
      SET
        "isActive" = true,
        "deletedAt" = NULL,
        "deletedBy" = NULL
      WHERE path LIKE '/buildings%';
    `);
  }
}

