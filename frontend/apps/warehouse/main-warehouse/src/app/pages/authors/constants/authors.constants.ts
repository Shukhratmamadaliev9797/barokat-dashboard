import type { AuthorTopFilter } from '../types/authors.types';

export const authorBorderStyle = { borderColor: 'var(--color-slate-border)' };

export const topFilterOptions: Array<{
  value: AuthorTopFilter;
  label: string;
}> = [
  { value: 'all', label: 'Barchasi' },
  { value: 'top', label: 'Faqat top' },
  { value: 'regular', label: 'Oddiy mualliflar' },
];

