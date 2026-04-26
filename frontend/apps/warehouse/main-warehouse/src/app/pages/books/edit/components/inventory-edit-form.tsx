import { FormActions, SectionContainer, TextareaInput, Typography } from '@frontend-nx2/ui';
import { FormProvider, type UseFormReturn } from 'react-hook-form';
import { useRef } from 'react';
import { BasicDetailsSection } from '../../create/components/basic-details-section';
import { BarcodeAndStockSections } from '../../create/components/barcode-and-stock-sections';
import { ImageUploadSection } from '../../create/components/image-upload-section';

type Props = {
  controller: {
    t: (key: string) => string;
    categories: {
      mainCategoryId: string;
      subCategoryId: string;
      mainCategoryQuery: string;
      subCategoryQuery: string;
    };
    onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
    imagePicker: {
      images: Array<{ id: string; file: File; previewUrl: string; status: 'ready' | 'uploading'; progress: number }>;
      imageCount: number;
      addImages: (files: FileList | null) => void;
      removeImage: (id: string) => void;
      reorderImages: (sourceId: string, targetId: string) => void;
    };
    existingImageUrls: string[];
    setExistingImageUrls: React.Dispatch<React.SetStateAction<string[]>>;
    resolveImageCandidates: (url: string) => string[];
    barcodeType: string;
    setBarcodeType: (value: string) => Promise<void>;
    barcode: string;
    setBarcode: React.Dispatch<React.SetStateAction<string>>;
    warningQuantity: string;
    setWarningQuantity: React.Dispatch<React.SetStateAction<string>>;
    isNewBook: boolean;
    setIsNewBook: React.Dispatch<React.SetStateAction<boolean>>;
    hideFromWebApp: boolean;
    setHideFromWebApp: React.Dispatch<React.SetStateAction<boolean>>;
    isBestSeller: boolean;
    setIsBestSeller: React.Dispatch<React.SetStateAction<boolean>>;
    error: string;
    isSaving: boolean;
    navigate: (path: string) => void;
  };
  detail: {
    variantId: number;
    title: string;
    pageCount: string;
    coverType: string;
    format: string;
    author: string;
    publisher: string;
    writtenLanguage: string;
    contentLanguage: string;
  };
  formMethods: UseFormReturn;
};

export function InventoryEditForm({ controller, detail, formMethods }: Props) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const cardStyle = {
    backgroundColor: 'var(--color-panel-strong)',
    borderColor: 'var(--color-white-faint)',
  } as const;
  const dropdownStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel-strong)',
  } as const;
  const dropdownButtonStyle = { color: 'var(--color-title)' } as const;
  const checkboxStyle = {
    borderColor: 'var(--color-slate-border)',
    backgroundColor: 'var(--color-panel)',
    accentColor: 'var(--color-blue-primary)',
  } as const;

  return (
    <FormProvider {...formMethods}>
      <form
        ref={formRef}
        className="space-y-5"
        onSubmit={controller.onSubmit}
        autoComplete="off"
      >
        <input type="hidden" name="mainCategoryId" value={controller.categories.mainCategoryId} />
        <input type="hidden" name="subCategoryId" value={controller.categories.subCategoryId} />

        <BasicDetailsSection
          t={controller.t}
          cardStyle={cardStyle}
          dropdownStyle={dropdownStyle}
          dropdownButtonStyle={dropdownButtonStyle}
          categories={controller.categories}
          initialValues={{
            title: detail.title,
            pageCount: detail.pageCount,
            coverType: detail.coverType === 'qattiq' || detail.coverType === 'flexible' ? detail.coverType : 'yumshoq',
            format: detail.format,
            author: detail.author,
            publisher: detail.publisher,
            writtenLanguage: detail.writtenLanguage,
            contentLanguage: detail.contentLanguage,
          }}
        />

        <SectionContainer
          label={controller.t('app.inventoryAdd.description')}
          labelTone="muted"
          containerClassName="p-5"
          containerStyle={cardStyle}
        >
          <TextareaInput
            name="fullDescriptionUz"
            label={controller.t('app.inventoryAdd.fullDescriptionUz')}
            required
            rows={4}
            autoResize
          />
        </SectionContainer>

        <ImageUploadSection
          t={controller.t}
          cardStyle={cardStyle}
          images={controller.imagePicker.images}
          imageCount={controller.imagePicker.imageCount}
          addImages={controller.imagePicker.addImages}
          removeImage={controller.imagePicker.removeImage}
          reorderImages={controller.imagePicker.reorderImages}
          existingImages={controller.existingImageUrls}
          reorderExistingImages={(sourceUrl, targetUrl) =>
            controller.setExistingImageUrls((prev) => {
              if (sourceUrl === targetUrl) return prev;
              const sourceIndex = prev.findIndex((item) => item === sourceUrl);
              const targetIndex = prev.findIndex((item) => item === targetUrl);
              if (sourceIndex < 0 || targetIndex < 0) return prev;
              const next = [...prev];
              const [moved] = next.splice(sourceIndex, 1);
              next.splice(targetIndex, 0, moved);
              return next;
            })
          }
          removeExistingImage={(url) =>
            controller.setExistingImageUrls((prev) => prev.filter((item) => item !== url))
          }
          resolveImageCandidates={controller.resolveImageCandidates}
        />

        <BarcodeAndStockSections
          t={controller.t}
          cardStyle={cardStyle}
          checkboxStyle={checkboxStyle}
          barcodeType={controller.barcodeType}
          setBarcodeType={(value) => void controller.setBarcodeType(value)}
          barcode={controller.barcode}
          setBarcode={controller.setBarcode}
          warningQuantity={controller.warningQuantity}
          setWarningQuantity={controller.setWarningQuantity}
          isNewBook={controller.isNewBook}
          setIsNewBook={controller.setIsNewBook}
          hideFromWebApp={controller.hideFromWebApp}
          setHideFromWebApp={controller.setHideFromWebApp}
          isBestSeller={controller.isBestSeller}
          setIsBestSeller={controller.setIsBestSeller}
        />

        {controller.error ? (
          <Typography variant="caption" tone="warning">
            {controller.error}
          </Typography>
        ) : null}

        <FormActions
          isSubmitting={controller.isSaving}
          cancelLabel="Bekor qilish"
          submitLabel="Saqlash"
          submittingLabel={controller.t('common.sending')}
          onCancel={() =>
            controller.navigate(`/main-warehouse/inventory/${detail.variantId}`)
          }
          onSubmit={() => formRef.current?.requestSubmit()}
        />
      </form>
    </FormProvider>
  );
}
