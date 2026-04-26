import { Typography } from '@frontend-nx2/ui';
import type { CSSProperties, ReactNode } from 'react';

export function UserModalField({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`${className ?? ''} space-y-1`}>
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      {children}
    </div>
  );
}

export function UserModalCheckbox({
  checked,
  text,
  onChange,
  style,
}: {
  checked: boolean;
  text: string;
  onChange: (v: boolean) => void;
  style: CSSProperties;
}) {
  return (
    <label
      className="inline-flex h-10 items-center gap-2 rounded-lg border px-3 text-sm"
      style={style}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4"
      />
      <Typography variant="caption" tone="muted">
        {text}
      </Typography>
    </label>
  );
}

