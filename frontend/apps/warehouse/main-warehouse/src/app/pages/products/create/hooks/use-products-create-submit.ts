import type { FormEvent } from 'react';
import type { FieldValues, UseFormClearErrors, UseFormSetError } from 'react-hook-form';
import type { CreatedResource } from '../../../books/create/services/inventory-add-book.api';
import {
  createBookVariant,
  createOrResolveBook,
  ensureCategoryIds,
  ensureSimpleOptionId,
  normalizeApiBaseUrl,
  rollbackCreatedResources,
  uploadBookVariantImage,
} from '../../../books/create/services/inventory-add-book.api';

type Params = {
  toast: { error: (message: string) => void; success: (message: string) => void };
  navigate: (path: string) => void;
  imageFiles: File[];
  barcodeType: string;
  barcode: string;
  name: string;
  mainCategoryId: string;
  mainCategoryName: string;
  publisherName: string;
  marking: string;
  unit: 'gram' | 'dona' | 'qadoq';
  warningQuantity: string;
  autoProductName: string;
  isNewBook: boolean;
  hideFromWebApp: boolean;
  isBestSeller: boolean;
  setIsSubmitting: (value: boolean) => void;
  setError: UseFormSetError<FieldValues>;
  clearErrors: UseFormClearErrors<FieldValues>;
  setMainCategoryError: (value: string) => void;
  setPublisherError: (value: string) => void;
};

export function useProductsCreateSubmit(params: Params) {
  return async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const descriptionRaw = formData.get('description');
    const description =
      typeof descriptionRaw === 'string' ? descriptionRaw.trim() : '';
    params.clearErrors();
    params.setMainCategoryError('');
    params.setPublisherError('');
    let hasValidationError = false;

    if (!params.name.trim()) {
      params.setError('name', { type: 'manual', message: "Tovar nomini kiriting" });
      hasValidationError = true;
    }
    if (!params.mainCategoryName.trim()) {
      params.setMainCategoryError('Kategoriyani kiriting');
      hasValidationError = true;
    }
    if (!params.unit) {
      params.setError('unit', { type: 'manual', message: "O'lchov birligini tanlang" });
      hasValidationError = true;
    }
    if (!params.publisherName.trim()) {
      params.setPublisherError("Ishlab chiqarilgan joyini kiriting");
      hasValidationError = true;
    }
    if (!params.barcode.trim()) {
      params.setError('barcode', { type: 'manual', message: 'Shtrixkodni kiriting' });
      hasValidationError = true;
    }

    if (hasValidationError) return;

    params.setIsSubmitting(true);
    const createdResources: CreatedResource[] = [];

    try {
      const apiBase = normalizeApiBaseUrl();
      const publisherId = await ensureSimpleOptionId(
        apiBase,
        '/publishers',
        params.publisherName.trim() || undefined,
        (value) => ({ name: value, itemType: 'product' }),
        createdResources,
      );

      const categoryIds = await ensureCategoryIds(
        apiBase,
        {
          itemType: 'product',
          mainCategoryId: params.mainCategoryId || undefined,
          mainCategoryName: params.mainCategoryName.trim() || undefined,
        },
        createdResources,
      );

      const bookId = await createOrResolveBook(
        apiBase,
        params.name.trim(),
        description || undefined,
        'product',
        {
          marking: params.marking.trim() || undefined,
          unit: params.unit,
          productName: params.autoProductName || undefined,
        },
        createdResources,
      );

      const imageUrls = await uploadBookVariantImage(apiBase, {
        bookId,
        files: params.imageFiles,
      });

      await createBookVariant(apiBase, {
        bookId,
        categoryId: categoryIds.categoryId,
        publisherId,
        warningQuantity:
          Number(params.warningQuantity || '0') > 0
            ? Number(params.warningQuantity)
            : undefined,
        barcodeType: params.barcodeType,
        barcode: params.barcode || undefined,
        isNewBook: params.isNewBook,
        hideFromWebApp: params.hideFromWebApp,
        isBestSeller: params.isBestSeller,
        imageUrls: imageUrls.length > 0 ? imageUrls : undefined,
      });

      params.toast.success('Tovar saqlandi');
      params.navigate('/main-warehouse/products');
    } catch {
      if (createdResources.length > 0) {
        await rollbackCreatedResources(normalizeApiBaseUrl(), createdResources);
      }
      params.toast.error('Tovarni saqlashda xatolik');
    } finally {
      params.setIsSubmitting(false);
    }
  };
}
