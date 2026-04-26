function getDigits(value: unknown): string {
  return String(value ?? '').replace(/\D/g, '');
}

function Le(value: unknown): string {
  const digits = getDigits(value);
  return (digits.startsWith('998') ? digits.slice(3) : digits).slice(0, 9);
}

function Te(value: unknown): string {
  const digits = Le(value);
  if (!digits) return '+998';
  const chunks = [digits.slice(0, 2), digits.slice(2, 5), digits.slice(5, 7), digits.slice(7, 9)];
  return `+998 ${chunks.filter(Boolean).join(' ')}`.trim();
}

function Ve(value: unknown): string | null | undefined {
  const digits = Le(value);
  if (!digits) return undefined;
  return digits.length === 9 ? Te(digits) : null;
}

function Me(dateValue: Date | string | number, rowId: number | string): string {
  const date = new Date(dateValue);
  const safeDate = Number.isNaN(date.getTime()) ? new Date() : date;
  const yyyy = safeDate.getFullYear();
  const mm = `${safeDate.getMonth() + 1}`.padStart(2, '0');
  const dd = `${safeDate.getDate()}`.padStart(2, '0');
  const hh = `${safeDate.getHours()}`.padStart(2, '0');
  const mi = `${safeDate.getMinutes()}`.padStart(2, '0');
  const ss = `${safeDate.getSeconds()}`.padStart(2, '0');
  return `${yyyy}${mm}${dd}-${hh}${mi}${ss}-${rowId}`;
}

function vt(date = new Date()): string {
  const dd = `${date.getDate()}`.padStart(2, '0');
  const mm = `${date.getMonth() + 1}`.padStart(2, '0');
  const yyyy = date.getFullYear();
  const hh = `${date.getHours()}`.padStart(2, '0');
  const mi = `${date.getMinutes()}`.padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${mi}`;
}

function formatDateTimeLocalInput(value: unknown): string {
  if (!value) return '';
  const date = new Date(value as string);
  if (Number.isNaN(date.getTime())) return '';
  const yyyy = date.getFullYear();
  const mm = `${date.getMonth() + 1}`.padStart(2, '0');
  const dd = `${date.getDate()}`.padStart(2, '0');
  const hh = `${date.getHours()}`.padStart(2, '0');
  const mi = `${date.getMinutes()}`.padStart(2, '0');
  return `${yyyy}-${mm}-${dd}T${hh}:${mi}`;
}

export {
  Le,
  Me,
  Te,
  Ve,
  formatDateTimeLocalInput,
  vt,
};

