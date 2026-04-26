import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  BackButton,
  FormActions,
  PageHeader,
  SectionContainer,
  TextareaInput,
  useToast,
} from '@frontend-nx2/ui';
import { useTranslation } from '@frontend-nx2/i18n';
import { FormProvider, useForm } from 'react-hook-form';
import { useRef } from 'react';
import { ImageUploadSection } from './components/image-upload-section';
import { useImagePicker } from './hooks/use-image-picker';
import { useCategorySelect } from './hooks/use-category-select';
import { BasicDetailsSection } from './components/basic-details-section';
import { BarcodeAndStockSections } from './components/barcode-and-stock-sections';
import { useBookCreatePrefill } from './hooks/use-book-create-prefill';
import { useBookCreateBarcode } from './hooks/use-book-create-barcode';
import { useBookCreateSubmit } from './hooks/use-book-create-submit';
import type { InventoryAddBookPageProps } from './types/book-create-page.types';

export function InventoryAddBookPage({
  sourceVariantId = null,
  variantMode = false,
}: InventoryAddBookPageProps = {}) {
  const formRef = useRef<HTMLFormElement | null>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const toast = useToast();
  const { t } = useTranslation();
  const formMethods = useForm();
  const imagePicker = useImagePicker();
  const barcodeController = useBookCreateBarcode();
  const prefillController = useBookCreatePrefill({
    searchParams,
    sourceVariantId,
    setFormDescription: (value) =>
      formMethods.setValue('fullDescriptionUz', value, { shouldDirty: false }),
  });
  const categories = useCategorySelect('book', {
    mainCategoryName: prefillController.prefillValues.mainCategoryName,
    subCategoryName: prefillController.prefillValues.subCategoryName,
  });
  const submitController = useBookCreateSubmit({
    t,
    toast,
    navigate,
    categories,
    imagePicker,
    barcode: barcodeController.barcode,
    warningQuantity: prefillController.warningQuantity,
    variantMode,
    prefillBookId: prefillController.prefillBookId,
    setError: formMethods.setError,
    clearErrors: formMethods.clearErrors,
  });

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
    <section className="space-y-4">
      <PageHeader
        title={variantMode ? "Yangi variant qo'shish" : t('app.inventoryAdd.title')}
        breadcrumbItems={[
          { label: "Kitoblar ro'yxati", onClick: () => navigate('/main-warehouse/inventory') },
          { label: variantMode ? "Yangi variant qo'shish" : t('app.inventoryAdd.title') },
        ]}
        description={
          variantMode
            ? "Tanlangan kitob uchun yangi variant ma'lumotlarini kiriting."
            : "Yangi kitob ma'lumotlarini kiriting va omborga qo'shing."
        }
        icon={
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M4 6.5C4 5.12 5.12 4 6.5 4H20v16H6.5A2.5 2.5 0 0 1 4 17.5v-11Z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M8 8h8M8 12h8M8 16h5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        }
        action={<BackButton onClick={() => navigate('/main-warehouse/inventory')} />}
      />
      <FormProvider {...formMethods}>
        <form ref={formRef} className="space-y-5" onSubmit={submitController.onSubmit} autoComplete="off">
          <input type="hidden" name="mainCategoryId" value={categories.mainCategoryId} />
          <input type="hidden" name="subCategoryId" value={categories.subCategoryId} />

          <BasicDetailsSection
            t={t}
            cardStyle={cardStyle}
            dropdownStyle={dropdownStyle}
            dropdownButtonStyle={dropdownButtonStyle}
            categories={categories}
            initialValues={{
              title: prefillController.prefillValues.title ?? prefillController.initialTitle,
              author: prefillController.prefillValues.author,
            }}
          />

          <SectionContainer
            label={t('app.inventoryAdd.description')}
            labelTone="muted"
            containerClassName="p-5"
            containerStyle={cardStyle}
          >
            <TextareaInput
              name="fullDescriptionUz"
              label={t('app.inventoryAdd.fullDescriptionUz')}
              required
              rows={4}
              autoResize
              className="mt-1"
            />
          </SectionContainer>

          <ImageUploadSection
            t={t}
            cardStyle={cardStyle}
            images={imagePicker.images}
            imageCount={imagePicker.imageCount}
            addImages={imagePicker.addImages}
            removeImage={imagePicker.removeImage}
            reorderImages={imagePicker.reorderImages}
          />

          <BarcodeAndStockSections
            t={t}
            cardStyle={cardStyle}
            checkboxStyle={checkboxStyle}
            barcodeType={barcodeController.barcodeType}
            setBarcodeType={(value) => void barcodeController.setBarcodeType(value)}
            barcode={barcodeController.barcode}
            setBarcode={barcodeController.setBarcode}
            warningQuantity={prefillController.warningQuantity}
            setWarningQuantity={prefillController.setWarningQuantity}
          />

          <FormActions
            isSubmitting={submitController.isSubmitting}
            cancelLabel="Bekor qilish"
            submitLabel="Saqlash"
            submittingLabel={t('common.sending')}
            onCancel={() => navigate('/main-warehouse/inventory')}
            onSubmit={() => formRef.current?.requestSubmit()}
          />
        </form>
      </FormProvider>
    </section>
  );
}
