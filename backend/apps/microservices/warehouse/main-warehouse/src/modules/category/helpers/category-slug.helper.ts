export function buildCategorySlug(name: string): string {
  const map: Record<string, string> = {
    ʻ: '',
    "'": '',
    '\u2018': '',
    '\u2019': '',
    ʼ: '',
    ğ: 'g',
    ş: 's',
    ç: 'c',
    ı: 'i',
    ö: 'o',
    ü: 'u',
    Ö: 'o',
    Ü: 'u',
  };

  return name
    .toLowerCase()
    .replace(/[ʻ''ʼğşçıöüÖÜ]/g, (char) => map[char] ?? '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
