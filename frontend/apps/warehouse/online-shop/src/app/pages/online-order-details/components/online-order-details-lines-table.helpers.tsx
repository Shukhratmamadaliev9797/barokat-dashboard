import type { CSSProperties, ReactNode } from 'react';
import { Typography } from '@frontend-nx2/ui';

export function Head({
  children,
  align = 'left',
}: {
  children: ReactNode;
  align?: 'left' | 'right';
}) {
  return (
    <th
      className={`px-3 py-2 ${align === 'right' ? 'text-right' : 'text-left'}`}
    >
      <Typography as="span" variant="label" tone="muted">
        {children}
      </Typography>
    </th>
  );
}

export function Body({
  children,
  align = 'left',
}: {
  children: ReactNode;
  align?: 'left' | 'right';
}) {
  return (
    <td className={`px-3 py-2 ${align === 'right' ? 'text-right' : ''}`}>
      <Typography as="span" variant="label" tone="title">
        {children}
      </Typography>
    </td>
  );
}

export function EmptyRow({ text }: { text: string }) {
  return (
    <tr
      className="border-t"
      style={{ borderColor: 'var(--color-slate-border)' }}
    >
      <td colSpan={6} className="px-3 py-6 text-center">
        <Typography as="span" variant="label" tone="muted">
          {text}
        </Typography>
      </td>
    </tr>
  );
}

export function EditCell({
  value,
  onChange,
  style,
  placeholder,
  type = 'text',
}: {
  value: string;
  onChange: (value: string) => void;
  style: CSSProperties;
  placeholder: string;
  type?: 'text' | 'number';
}) {
  return (
    <td className="px-3 py-2">
      <input
        type={type}
        min={type === 'number' ? 0 : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="focus-accent h-9 w-full rounded-md border px-2 text-sm outline-none"
        style={style}
        placeholder={placeholder}
      />
    </td>
  );
}
