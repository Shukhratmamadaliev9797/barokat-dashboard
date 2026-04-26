import { SectionContainer } from '@frontend-nx2/ui';
import { CheckTemplateFormBasicFields } from './check-template-form-basic-fields';
import { CheckTemplateFormLayoutFields } from './check-template-form-layout-fields';
import { CheckTemplateFormVisibilityFields } from './check-template-form-visibility-fields';
import type { LocalPreviewSettings } from '../types';

type CheckTemplateFormProps = {
  loading: boolean;
  storeName: string;
  footerText: string;
  showQr: boolean;
  showSeller: boolean;
  showParty: boolean;
  localSettings: LocalPreviewSettings;
  onStoreNameChange: (value: string) => void;
  onFooterTextChange: (value: string) => void;
  onShowQrChange: (checked: boolean) => void;
  onShowSellerChange: (checked: boolean) => void;
  onShowPartyChange: (checked: boolean) => void;
  onLocalSettingsChange: (
    updater: (previous: LocalPreviewSettings) => LocalPreviewSettings,
  ) => void;
};

export function CheckTemplateForm({
  loading,
  storeName,
  footerText,
  showQr,
  showSeller,
  showParty,
  localSettings,
  onStoreNameChange,
  onFooterTextChange,
  onShowQrChange,
  onShowSellerChange,
  onShowPartyChange,
  onLocalSettingsChange,
}: CheckTemplateFormProps) {
  return (
    <SectionContainer label="Asosiy sozlamalar" containerClassName="p-4 md:p-5">
      <CheckTemplateFormBasicFields
        loading={loading}
        storeName={storeName}
        footerText={footerText}
        localSettings={localSettings}
        onStoreNameChange={onStoreNameChange}
        onFooterTextChange={onFooterTextChange}
        onLocalSettingsChange={onLocalSettingsChange}
      />

      <CheckTemplateFormLayoutFields
        localSettings={localSettings}
        onLocalSettingsChange={onLocalSettingsChange}
      />

      <CheckTemplateFormVisibilityFields
        showQr={showQr}
        showSeller={showSeller}
        showParty={showParty}
        localSettings={localSettings}
        onShowQrChange={onShowQrChange}
        onShowSellerChange={onShowSellerChange}
        onShowPartyChange={onShowPartyChange}
        onLocalSettingsChange={onLocalSettingsChange}
      />
    </SectionContainer>
  );
}
