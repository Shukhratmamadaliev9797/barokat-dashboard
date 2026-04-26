import { Checkbox } from '@frontend-nx2/ui';
import type { LocalPreviewSettings } from '../types';

type CheckTemplateFormVisibilityFieldsProps = {
  showQr: boolean;
  showSeller: boolean;
  showParty: boolean;
  localSettings: LocalPreviewSettings;
  onShowQrChange: (checked: boolean) => void;
  onShowSellerChange: (checked: boolean) => void;
  onShowPartyChange: (checked: boolean) => void;
  onLocalSettingsChange: (
    updater: (previous: LocalPreviewSettings) => LocalPreviewSettings,
  ) => void;
};

export function CheckTemplateFormVisibilityFields({
  showQr,
  showSeller,
  showParty,
  localSettings,
  onShowQrChange,
  onShowSellerChange,
  onShowPartyChange,
  onLocalSettingsChange,
}: CheckTemplateFormVisibilityFieldsProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox name="showQr" checked={showQr} onChange={onShowQrChange} />
        <span style={{ color: 'var(--color-title)' }}>QR kod chiqsin</span>
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          name="showSeller"
          checked={showSeller}
          onChange={onShowSellerChange}
        />
        <span style={{ color: 'var(--color-title)' }}>Sotuvchi chiqsin</span>
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox name="showParty" checked={showParty} onChange={onShowPartyChange} />
        <span style={{ color: 'var(--color-title)' }}>Tomon chiqsin</span>
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          name="showDateTime"
          checked={localSettings.showDateTime}
          onChange={(checked: boolean) =>
            onLocalSettingsChange((previous) => ({
              ...previous,
              showDateTime: checked,
            }))
          }
        />
        <span style={{ color: 'var(--color-title)' }}>Sana-vaqt chiqsin</span>
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          name="showDocumentNumber"
          checked={localSettings.showDocumentNumber}
          onChange={(checked: boolean) =>
            onLocalSettingsChange((previous) => ({
              ...previous,
              showDocumentNumber: checked,
            }))
          }
        />
        <span style={{ color: 'var(--color-title)' }}>Chek raqami chiqsin</span>
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          name="showHeaderDivider"
          checked={localSettings.showHeaderDivider}
          onChange={(checked: boolean) =>
            onLocalSettingsChange((previous) => ({
              ...previous,
              showHeaderDivider: checked,
            }))
          }
        />
        <span style={{ color: 'var(--color-title)' }}>Header chiziq chiqsin</span>
      </label>
    </div>
  );
}
