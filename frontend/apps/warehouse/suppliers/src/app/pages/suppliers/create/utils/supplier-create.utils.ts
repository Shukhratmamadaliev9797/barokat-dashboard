export const UZ_PHONE_PREFIX = '+998';

export function formatUzPhone(rawValue: string): string {
  const onlyDigits = rawValue.replace(/\D/g, '');
  const local = (
    onlyDigits.startsWith('998') ? onlyDigits.slice(3) : onlyDigits
  ).slice(0, 9);

  const p1 = local.slice(0, 2);
  const p2 = local.slice(2, 5);
  const p3 = local.slice(5, 7);
  const p4 = local.slice(7, 9);

  let formatted = UZ_PHONE_PREFIX;
  if (p1) formatted += ` ${p1}`;
  if (p2) formatted += ` ${p2}`;
  if (p3) formatted += ` ${p3}`;
  if (p4) formatted += ` ${p4}`;

  return formatted;
}

export function extractLocalDigits(value: string): string {
  const digits = value.replace(/\D/g, '');
  return (digits.startsWith('998') ? digits.slice(3) : digits).slice(0, 9);
}
