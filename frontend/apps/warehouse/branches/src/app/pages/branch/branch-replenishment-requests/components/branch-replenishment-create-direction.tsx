import { Card, Typography } from '@frontend-nx2/ui';
import type { CSSProperties } from 'react';

type Props = {
  inputStyle: CSSProperties;
  primaryBranchId: number | null;
  primaryBranchName: string;
};

export function BranchReplenishmentCreateDirection({
  inputStyle,
  primaryBranchId,
  primaryBranchName,
}: Props) {
  return (
    <div className="space-y-2">
      <Typography variant="label" tone="title">Yo&apos;nalish</Typography>
      <Card className="p-3" style={inputStyle}>
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Qayerdan" value="Asosiy ombor" inputStyle={inputStyle} />
          <Field
            label="Qayerga"
            value={primaryBranchName || (primaryBranchId ? `Filial #${primaryBranchId}` : '-')}
            inputStyle={inputStyle}
          />
        </div>
      </Card>
    </div>
  );
}

function Field({
  label,
  value,
  inputStyle,
}: {
  label: string;
  value: string;
  inputStyle: CSSProperties;
}) {
  return (
    <div className="space-y-2">
      <Typography as="span" variant="caption" tone="muted">{label}</Typography>
      <input
        value={value}
        readOnly
        className="h-10 w-full rounded-lg border px-3 text-sm outline-none"
        style={inputStyle}
      />
    </div>
  );
}
