import type { CSSProperties } from 'react';
import { Typography } from '@frontend-nx2/ui';
import { HeaderActionButton } from './online-order-details-header-action-button';

type OnlineOrderDetailsStateViewProps = {
  title: string;
  text: string;
  panelStyle: CSSProperties;
  strongPanelStyle: CSSProperties;
  onBack: () => void;
};

export function OnlineOrderDetailsStateView({
  title,
  text,
  panelStyle,
  strongPanelStyle,
  onBack,
}: OnlineOrderDetailsStateViewProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <Typography variant="h2" tone="white">
          {title}
        </Typography>
        <HeaderActionButton
          text="Ro'yxatga qaytish"
          onClick={onBack}
          style={panelStyle}
        />
      </div>
      <div className="rounded-2xl border p-4" style={strongPanelStyle}>
        <Typography variant="p" tone="muted">
          {text}
        </Typography>
      </div>
    </section>
  );
}

