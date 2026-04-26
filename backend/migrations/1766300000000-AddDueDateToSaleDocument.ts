import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddDueDateToSaleDocument1766300000000 implements MigrationInterface {
  name = 'AddDueDateToSaleDocument1766300000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE sale_document
      ADD COLUMN IF NOT EXISTS due_date DATE
    `);

    await queryRunner.query(`
      UPDATE sale_document
      SET due_date = TO_DATE(
        SUBSTRING(notes FROM '\\[DUE_DATE:(\\d{4}-\\d{2}-\\d{2})\\]'),
        'YYYY-MM-DD'
      )
      WHERE due_date IS NULL
        AND notes ~ '\\[DUE_DATE:\\d{4}-\\d{2}-\\d{2}\\]'
    `);

    await queryRunner.query(`
      UPDATE sale_document
      SET notes = NULLIF(
        TRIM(
          REGEXP_REPLACE(
            notes,
            '\\s*\\[DUE_DATE:\\d{4}-\\d{2}-\\d{2}\\]\\s*',
            ' ',
            'g'
          )
        ),
        ''
      )
      WHERE notes ~ '\\[DUE_DATE:\\d{4}-\\d{2}-\\d{2}\\]'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE sale_document
      SET notes = NULLIF(
        TRIM(
          CONCAT_WS(
            ' ',
            NULLIF(TRIM(notes), ''),
            '[DUE_DATE:' || TO_CHAR(due_date, 'YYYY-MM-DD') || ']'
          )
        ),
        ''
      )
      WHERE due_date IS NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE sale_document
      DROP COLUMN IF EXISTS due_date
    `);
  }
}
