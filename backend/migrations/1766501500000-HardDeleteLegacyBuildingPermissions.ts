import { MigrationInterface, QueryRunner } from 'typeorm';

export class HardDeleteLegacyBuildingPermissions1766501500000
  implements MigrationInterface
{
  name = 'HardDeleteLegacyBuildingPermissions1766501500000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DELETE FROM permission
      WHERE path LIKE '/buildings%';
    `);
  }

  public async down(): Promise<void> {
    // Irreversible cleanup: legacy records are intentionally removed.
  }
}

