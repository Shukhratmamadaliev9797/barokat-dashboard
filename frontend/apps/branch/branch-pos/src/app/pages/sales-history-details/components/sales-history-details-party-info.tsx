import type { CSSProperties } from 'react';
import { partyTypeLabel } from '../utils';

type Props = {
  panelStrongStyle: CSSProperties;
  panelStyle: CSSProperties;
  partyName: string;
  partyPhone: string;
  partyType: string;
};

export function SalesHistoryDetailsPartyInfo({
  panelStrongStyle,
  panelStyle,
  partyName,
  partyPhone,
  partyType,
}: Props) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold" style={{ color: 'var(--color-title)' }}>
        Haridor ma&apos;lumoti
      </p>
      <div className="rounded-2xl border p-4 md:p-5" style={panelStrongStyle}>
        <div className="grid gap-3">
          <Item title="Haridor ismi" value={partyName} panelStyle={panelStyle} />
          <Item title="Telefon" value={partyPhone} panelStyle={panelStyle} />
          <Item title="Tanlangan tur" value={partyTypeLabel(partyType)} panelStyle={panelStyle} />
        </div>
      </div>
    </div>
  );
}

type ItemProps = { title: string; value: string; panelStyle: CSSProperties };
function Item({ title, value, panelStyle }: ItemProps) {
  return (
    <div className="w-full rounded-xl border p-3" style={panelStyle}>
      <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{title}</p>
      <p className="mt-1 text-sm font-medium" style={{ color: 'var(--color-title)' }}>{value}</p>
    </div>
  );
}
