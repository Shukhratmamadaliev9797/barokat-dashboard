import { FilterField, FilterInput } from '@frontend-nx2/ui';
import { INPUT_STYLE } from '../constants';
import type { LocalPreviewSettings } from '../types';

type CheckTemplateFormBasicFieldsProps = {
  loading: boolean;
  storeName: string;
  footerText: string;
  localSettings: LocalPreviewSettings;
  onStoreNameChange: (value: string) => void;
  onFooterTextChange: (value: string) => void;
  onLocalSettingsChange: (
    updater: (previous: LocalPreviewSettings) => LocalPreviewSettings,
  ) => void;
};

export function CheckTemplateFormBasicFields({
  loading,
  storeName,
  footerText,
  localSettings,
  onStoreNameChange,
  onFooterTextChange,
  onLocalSettingsChange,
}: CheckTemplateFormBasicFieldsProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <FilterField label="Do'kon nomi">
        <FilterInput
          value={storeName}
          onChange={onStoreNameChange}
          className="w-full"
          style={INPUT_STYLE}
          disabled={loading}
        />
      </FilterField>
      <FilterField label="Footer matni">
        <FilterInput
          value={footerText}
          onChange={onFooterTextChange}
          className="w-full"
          style={INPUT_STYLE}
          disabled={loading}
        />
      </FilterField>
      <FilterField label="Telefon">
        <FilterInput
          value={localSettings.storePhone}
          onChange={(value: string) =>
            onLocalSettingsChange((previous) => ({
              ...previous,
              storePhone: value,
            }))
          }
          className="w-full"
          style={INPUT_STYLE}
        />
      </FilterField>
      <FilterField label="Manzil">
        <FilterInput
          value={localSettings.storeAddress}
          onChange={(value: string) =>
            onLocalSettingsChange((previous) => ({
              ...previous,
              storeAddress: value,
            }))
          }
          className="w-full"
          style={INPUT_STYLE}
        />
      </FilterField>
    </div>
  );
}
