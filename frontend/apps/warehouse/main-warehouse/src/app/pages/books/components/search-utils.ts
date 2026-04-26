const CYR_TO_LAT: Record<string, string> = {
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

export function normalizeSearchText(value: string) {
  const lower = value
    .toLowerCase()
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/o‘|o'|oʻ|oʼ/g, "o'")
    .replace(/g‘|g'|gʻ|gʼ/g, "g'");

  let out = '';
  for (const ch of lower) {
    out += CYR_TO_LAT[ch] ?? ch;
  }

  return out.replace(/\s+/g, ' ').trim();
}
