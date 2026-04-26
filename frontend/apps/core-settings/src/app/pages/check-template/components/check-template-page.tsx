import { useNavigate } from 'react-router-dom';
import { CheckTemplateForm } from './check-template-form';
import { CheckTemplateHeader } from './check-template-header';
import { CheckTemplatePreview } from './check-template-preview';
import { useCheckTemplatePage } from '../hooks';

export function CheckTemplatePage() {
  const navigate = useNavigate();
  const {
    loading,
    saving,
    storeName,
    setStoreName,
    footerText,
    setFooterText,
    showQr,
    setShowQr,
    showSeller,
    setShowSeller,
    showParty,
    setShowParty,
    updatedAt,
    qrDataUrl,
    localSettings,
    setLocalSettings,
    handleSave,
    paperWidthPx,
    previewLines,
    previewCurrency,
    previewReceiptNo,
    previewReceiptDate,
    total,
  } = useCheckTemplatePage();

  return (
    <section className="space-y-4">
      <CheckTemplateHeader
        loading={loading}
        saving={saving}
        onSave={() => void handleSave()}
        onNavigateHome={() => navigate('/core-settings')}
      />

      <div className="grid gap-4 xl:grid-cols-[1.15fr_1fr]">
        <CheckTemplateForm
          loading={loading}
          storeName={storeName}
          footerText={footerText}
          showQr={showQr}
          showSeller={showSeller}
          showParty={showParty}
          localSettings={localSettings}
          onStoreNameChange={setStoreName}
          onFooterTextChange={setFooterText}
          onShowQrChange={setShowQr}
          onShowSellerChange={setShowSeller}
          onShowPartyChange={setShowParty}
          onLocalSettingsChange={setLocalSettings}
        />

        <CheckTemplatePreview
          paperWidthPx={paperWidthPx}
          storeName={storeName}
          storePhone={localSettings.storePhone}
          storeAddress={localSettings.storeAddress}
          headerAlign={localSettings.headerAlign}
          footerAlign={localSettings.footerAlign}
          qrPosition={localSettings.qrPosition}
          showHeaderDivider={localSettings.showHeaderDivider}
          showDateTime={localSettings.showDateTime}
          showDocumentNumber={localSettings.showDocumentNumber}
          showSeller={showSeller}
          showParty={showParty}
          showQr={showQr}
          receiptDateLabel={previewReceiptDate}
          receiptNo={previewReceiptNo}
          lines={previewLines}
          total={total}
          footerText={footerText}
          qrDataUrl={qrDataUrl}
          previewCurrency={previewCurrency}
          updatedAt={updatedAt}
        />
      </div>
    </section>
  );
}
