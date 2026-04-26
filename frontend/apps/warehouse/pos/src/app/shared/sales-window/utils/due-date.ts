export const DUE_DATE_META_PREFIX = '[DUE_DATE:';

export function buildDefaultDueDateInput(weeks = 7): string {
  const date = new Date();
  date.setDate(date.getDate() + weeks * 7);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function extractDueDateMeta(input: string | null | undefined): string | null {
  const source = String(input ?? '');
  const match = source.match(/\[DUE_DATE:(\d{4}-\d{2}-\d{2})\]/);
  return match?.[1] ?? null;
}

export function stripDueDateMeta(input: string | null | undefined): string {
  return String(input ?? '')
    .replace(/\s*\[DUE_DATE:\d{4}-\d{2}-\d{2}\]\s*/g, ' ')
    .trim();
}

export function buildSaleNoteWithDueDate(
  note: string,
  dueDateInput: string,
  includeMeta: boolean,
): string | undefined {
  const base = note.trim();
  if (!includeMeta) return base || undefined;
  const meta = `${DUE_DATE_META_PREFIX}${dueDateInput}]`;
  return [base, meta].filter(Boolean).join(' ').trim() || undefined;
}
