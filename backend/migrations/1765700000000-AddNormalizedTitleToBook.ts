import { MigrationInterface, QueryRunner } from 'typeorm';

const CYRILLIC_TO_LATIN_MAP: Record<string, string> = {
  а: 'a',
  б: 'b',
  в: 'v',
  г: 'g',
  д: 'd',
  е: 'e',
  ё: 'yo',
  ж: 'j',
  з: 'z',
  и: 'i',
  й: 'y',
  к: 'k',
  л: 'l',
  м: 'm',
  н: 'n',
  о: 'o',
  п: 'p',
  р: 'r',
  с: 's',
  т: 't',
  у: 'u',
  ф: 'f',
  х: 'x',
  ц: 'ts',
  ч: 'ch',
  ш: 'sh',
  щ: 'sh',
  ъ: '',
  ь: '',
  э: 'e',
  ю: 'yu',
  я: 'ya',
  қ: 'q',
  ғ: "g'",
  ҳ: 'h',
  ў: "o'",
};

function normalizeBookTitleForIdentity(value: string): string {
  const normalizedSource = String(value ?? '')
    .toLowerCase()
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/o‘|o'|oʻ|oʼ/g, "o'")
    .replace(/g‘|g'|gʻ|gʼ/g, "g'");

  let transliterated = '';
  for (const char of normalizedSource) {
    transliterated += CYRILLIC_TO_LATIN_MAP[char] ?? char;
  }

  return transliterated
    .replace(/[^a-z0-9'\s]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 255);
}

export class AddNormalizedTitleToBook1765700000000
  implements MigrationInterface
{
  name = 'AddNormalizedTitleToBook1765700000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "book"
      ADD COLUMN IF NOT EXISTS "normalized_title" VARCHAR(255)
    `);

    const rows = (await queryRunner.query(`
      SELECT id, title, item_type AS "itemType", "isActive"
      FROM "book"
      ORDER BY id ASC
    `)) as Array<{
      id: number | string;
      title: string | null;
      itemType: string | null;
      isActive: boolean;
    }>;

    const seenActive = new Map<string, number>();
    for (const row of rows) {
      const id = Number(row.id);
      const itemType = String(row.itemType ?? 'book');
      const baseNormalized =
        normalizeBookTitleForIdentity(String(row.title ?? '')) || `book-${id}`;

      let normalizedTitle = baseNormalized;
      if (row.isActive) {
        const dedupeKey = `${itemType}::${baseNormalized}`;
        const duplicateCount = seenActive.get(dedupeKey) ?? 0;
        if (duplicateCount > 0) {
          const suffix = ` ${id}`;
          normalizedTitle = `${baseNormalized.slice(0, 255 - suffix.length)}${suffix}`;
        }
        seenActive.set(dedupeKey, duplicateCount + 1);
      }

      await queryRunner.query(
        `
          UPDATE "book"
          SET "normalized_title" = $1
          WHERE id = $2
        `,
        [normalizedTitle, id],
      );
    }

    await queryRunner.query(`
      ALTER TABLE "book"
      ALTER COLUMN "normalized_title" SET NOT NULL
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "ux_book_item_type_normalized_title_active"
      ON "book" ("item_type", "normalized_title")
      WHERE "isActive" = true
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DROP INDEX IF EXISTS "ux_book_item_type_normalized_title_active"
    `);
    await queryRunner.query(`
      ALTER TABLE "book"
      DROP COLUMN IF EXISTS "normalized_title"
    `);
  }
}
