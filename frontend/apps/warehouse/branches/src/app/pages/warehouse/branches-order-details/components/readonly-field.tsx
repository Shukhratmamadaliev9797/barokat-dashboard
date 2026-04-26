import { Typography } from '@frontend-nx2/ui';
import type { ReadonlyFieldProps } from '../types';

export function BranchesOrderReadonlyField({
  label,
  value,
  inputStyle,
  className,
  isEditable = false,
  type = 'text',
}: ReadonlyFieldProps) {
  return (
    <div className={className ?? 'space-y-1'}>
      <Typography variant="caption" tone="muted">
        {label}
      </Typography>
      {isEditable ? (
        <input
          key={`${label}-${type}-${value}`}
          type={type}
          defaultValue={value}
          placeholder={label}
          className="focus-accent h-10 w-full rounded-lg border px-3 text-sm outline-none"
          style={inputStyle}
        />
      ) : (
        <div
          className="flex h-10 items-center rounded-lg border px-3 text-sm"
          style={inputStyle}
        >
          <Typography as="span" variant="label" tone="title">
            {value || '-'}
          </Typography>
        </div>
      )}
    </div>
  );
}
