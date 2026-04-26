import {
  BackButton,
  DeleteIcon,
  EditIcon,
  IconOutlineButton,
  PageHeader,
  SectionContainer,
  TextareaInput,
} from '@frontend-nx2/ui';
import { FormProvider, useForm } from 'react-hook-form';
import { ImageUploadSection } from '../../books/create/components/image-upload-section';
import { ProductsBarcodeSection } from './components/products-barcode-section';
import { ProductsBaseInfoSection } from './components/products-base-info-section';
import { ProductsVisibilitySection } from './components/products-visibility-section';
import { useProductsCreateController } from './hooks/use-products-create-controller';

export function ProductsAddPage() {
  const formMethods = useForm({
    defaultValues: {
      name: '',
      mainCategoryName: '',
      marking: '',
      unit: 'dona',
      warningQuantity: '',
      productName: '',
      publisherName: '',
      description: '',
      barcodeType: 'book_barcode',
      barcode: '',
    },
  });
  const controller = useProductsCreateController({
    setError: formMethods.setError,
    clearErrors: formMethods.clearErrors,
  });
  const cardStyle = {
    backgroundColor: 'var(--color-panel-strong)',
    borderColor: 'var(--color-white-faint)',
  } as const;

  return (
    <section className="space-y-4">
      <PageHeader
        title="Yangi tovar qo'shish"
        description="Yangi tovar ma'lumotlarini kiriting va omborga qo'shing."
        breadcrumbItems={[
          {
            label: "Tovarlar ro'yxati",
            onClick: () => controller.navigate('/main-warehouse/products'),
          },
          { label: "Yangi tovar qo'shish" },
        ]}
        action={
          <BackButton
            onClick={() => controller.navigate('/main-warehouse/products')}
          />
        }
      />

      <FormProvider {...formMethods}>
        <form
          className="space-y-5"
          onSubmit={controller.onSubmit}
          autoComplete="off"
        >
          <ProductsBaseInfoSection
            controller={controller}
            cardStyle={cardStyle}
          />
          <SectionContainer
            label="Mahsulot haqida"
            labelTone="muted"
            containerClassName="p-5"
            containerStyle={cardStyle}
          >
            <TextareaInput
              name="description"
              label="Tavsif"
              rows={4}
              autoResize
              className="mt-1"
            />
          </SectionContainer>
          <ProductsBarcodeSection
            controller={controller}
            cardStyle={cardStyle}
          />
          <ImageUploadSection
            t={controller.t}
            cardStyle={cardStyle}
            images={controller.imagePicker.images}
            imageCount={controller.imagePicker.imageCount}
            addImages={controller.imagePicker.addImages}
            removeImage={controller.imagePicker.removeImage}
            reorderImages={controller.imagePicker.reorderImages}
          />
          <ProductsVisibilitySection
            controller={controller}
            cardStyle={cardStyle}
          />
          <div className="flex items-center justify-end gap-3">
            <IconOutlineButton
              label="Bekor qilish"
              size="sm"
              type="button"
              icon={<DeleteIcon size={16} />}
              iconColor="var(--color-red)"
              onClick={() => controller.navigate('/main-warehouse/products')}
            />
            <IconOutlineButton
              label={
                controller.isSubmitting
                  ? 'Saqlanmoqda...'
                  : 'Saqlash'
              }
              size="sm"
              type="submit"
              icon={<EditIcon size={16} />}
              iconColor="var(--color-cyan-accent)"
              disabled={controller.isSubmitting}
            />
          </div>
        </form>
      </FormProvider>
    </section>
  );
}
