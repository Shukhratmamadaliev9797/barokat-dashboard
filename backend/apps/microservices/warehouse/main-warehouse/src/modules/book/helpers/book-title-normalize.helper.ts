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

export function normalizeBookTitleForIdentity(value: string): string {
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
